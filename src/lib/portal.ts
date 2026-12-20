// Client portal data layer.
//
// Two backends with the same API:
// - Supabase (auth, Postgres, file storage) when PUBLIC_SUPABASE_URL and
//   PUBLIC_SUPABASE_ANON_KEY are set. Tables and access rules: supabase/migrations/.
// - Demo mode otherwise: everything is kept in this browser (localStorage and
//   IndexedDB), so the portal can be tried before any account exists.
//   Nothing leaves the browser in demo mode.

import type { SupabaseClient } from "@supabase/supabase-js";

export type Role = "client" | "admin";
export type EngagementType = "consulting" | "standard" | "build" | "operations";
export type RequestStatus = "new" | "reviewing" | "proposal" | "active" | "closed";

export interface Profile { id: string; email: string; full_name: string; company: string; phone?: string; role: Role }
export interface ClientRequest {
  id: string;
  client_id: string;
  engagement_type: EngagementType;
  title: string;
  details: Record<string, unknown>;
  estimate: unknown | null;
  status: RequestStatus;
  created_at: string;
  client?: { full_name: string; company: string; email: string };
}
export interface ClientDocument {
  id: string;
  client_id: string;
  request_id: string | null;
  category: string;
  name: string;
  size: number;
  mime: string;
  path: string;
  uploaded_by: string;
  created_at: string;
  client?: { full_name: string; company: string; email: string };
}

export const ENGAGEMENT_LABELS: Record<EngagementType, string> = {
  consulting: "Consulting",
  standard: "Standard solution",
  build: "Build from scratch",
  operations: "Operations / run support",
};
export const STATUS_LABELS: Record<RequestStatus, string> = {
  new: "New",
  reviewing: "In review",
  proposal: "Proposal sent",
  active: "In progress",
  closed: "Closed",
};
export const DOC_CATEGORIES = [
  "Project charter",
  "BRD (business requirements)",
  "Design document",
  "SOW (statement of work)",
  "SOP (operating procedure)",
  "Contract or NDA",
  "Data sample",
  "Other",
];
export const MAX_FILE_MB = 25;

const SUPABASE_URL = import.meta.env.PUBLIC_SUPABASE_URL as string | undefined;
const SUPABASE_KEY = import.meta.env.PUBLIC_SUPABASE_ANON_KEY as string | undefined;
export const isDemo = !(SUPABASE_URL && SUPABASE_KEY);
const BUCKET = "client-docs";

export interface SignUpInput { email: string; password: string; full_name: string; company: string; phone?: string }

export interface PortalApi {
  currentProfile(): Promise<Profile | null>;
  signIn(email: string, password: string): Promise<void>;
  /** Returns true when the user must confirm their email before signing in. */
  signUp(input: SignUpInput): Promise<boolean>;
  resetPassword(email: string): Promise<void>;
  updatePassword(password: string): Promise<void>;
  signOut(): Promise<void>;
  listRequests(): Promise<ClientRequest[]>;
  createRequest(input: Pick<ClientRequest, "engagement_type" | "title" | "details" | "estimate">): Promise<ClientRequest>;
  updateRequestStatus(id: string, status: RequestStatus): Promise<void>;
  listClients(): Promise<Profile[]>;
  listDocuments(): Promise<ClientDocument[]>;
  uploadDocument(file: File, meta: { category: string; request_id?: string | null; client_id?: string }): Promise<ClientDocument>;
  documentUrl(doc: ClientDocument): Promise<string>;
  deleteDocument(doc: ClientDocument): Promise<void>;
}

let api: Promise<PortalApi> | null = null;
export function portal(): Promise<PortalApi> {
  api ??= isDemo ? Promise.resolve(demoApi()) : supabaseApi();
  return api;
}

function safeName(name: string) {
  return name.normalize("NFKD").replace(/[^\w.\-]+/g, "_").slice(-120) || "file";
}

/* ------------------------------------------------------------------ */
/* Supabase                                                             */
/* ------------------------------------------------------------------ */

async function supabaseApi(): Promise<PortalApi> {
  const { createClient } = await import("@supabase/supabase-js");
  const sb: SupabaseClient = createClient(SUPABASE_URL!, SUPABASE_KEY!);
  const must = <R extends { data: unknown; error: { message: string } | null }>(r: R): NonNullable<R["data"]> => {
    if (r.error) throw new Error(r.error.message);
    return r.data as NonNullable<R["data"]>;
  };
  const userId = async () => {
    const { data } = await sb.auth.getUser();
    if (!data.user) throw new Error("Please sign in again.");
    return data.user.id;
  };
  const clientCols = "client:profiles!client_id(full_name, company, email)";

  return {
    async currentProfile() {
      const { data } = await sb.auth.getUser();
      if (!data.user) return null;
      return must(await sb.from("profiles").select("*").eq("id", data.user.id).single()) as Profile;
    },
    async signIn(email, password) {
      must(await sb.auth.signInWithPassword({ email, password }));
    },
    async signUp({ email, password, full_name, company, phone }) {
      const data = must(await sb.auth.signUp({
        email,
        password,
        options: { data: { full_name, company, phone }, emailRedirectTo: `${location.origin}/portal/` },
      }));
      return !data.session;
    },
    async resetPassword(email) {
      must(await sb.auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/portal/login/?reset=1` }));
    },
    async updatePassword(password) {
      must(await sb.auth.updateUser({ password }));
    },
    async signOut() {
      await sb.auth.signOut();
    },
    async listRequests() {
      return must(await sb.from("requests").select(`*, ${clientCols}`).order("created_at", { ascending: false })) as ClientRequest[];
    },
    async createRequest(input) {
      const client_id = await userId();
      return must(await sb.from("requests").insert({ ...input, client_id }).select().single()) as ClientRequest;
    },
    async updateRequestStatus(id, status) {
      must(await sb.from("requests").update({ status }).eq("id", id));
    },
    async listClients() {
      return must(await sb.from("profiles").select("*").order("company")) as Profile[];
    },
    async listDocuments() {
      return must(await sb.from("documents").select(`*, ${clientCols}`).order("created_at", { ascending: false })) as ClientDocument[];
    },
    async uploadDocument(file, meta) {
      const me = await userId();
      const client_id = meta.client_id || me;
      const path = `${client_id}/${crypto.randomUUID()}-${safeName(file.name)}`;
      must(await sb.storage.from(BUCKET).upload(path, file, { contentType: file.type || "application/octet-stream" }));
      const row = { client_id, request_id: meta.request_id || null, category: meta.category, name: file.name, size: file.size, mime: file.type, path, uploaded_by: me };
      const res = await sb.from("documents").insert(row).select().single();
      if (res.error) {
        await sb.storage.from(BUCKET).remove([path]);
        throw new Error(res.error.message);
      }
      return res.data as ClientDocument;
    },
    async documentUrl(doc) {
      const data = must(await sb.storage.from(BUCKET).createSignedUrl(doc.path, 60, { download: doc.name }));
      return data.signedUrl;
    },
    async deleteDocument(doc) {
      must(await sb.storage.from(BUCKET).remove([doc.path]));
      must(await sb.from("documents").delete().eq("id", doc.id));
    },
  };
}

/* ------------------------------------------------------------------ */
/* Demo mode (this browser only)                                        */
/* ------------------------------------------------------------------ */

interface DemoUser extends Profile { hash: string }

function demoApi(): PortalApi {
  const K = { users: "ac_demo_users", session: "ac_demo_session", requests: "ac_demo_requests", docs: "ac_demo_docs" };
  const read = <T>(k: string, d: T): T => {
    try { return JSON.parse(localStorage.getItem(k) || "null") ?? d; } catch { return d; }
  };
  const write = (k: string, v: unknown) => localStorage.setItem(k, JSON.stringify(v));
  const hash = async (s: string) => {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`alfacommit-demo:${s}`));
    return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
  };
  const me = (): DemoUser | null => {
    const id = localStorage.getItem(K.session);
    return read<DemoUser[]>(K.users, []).find((u) => u.id === id) ?? null;
  };
  const need = () => {
    const u = me();
    if (!u) throw new Error("Please sign in again.");
    return u;
  };
  const profile = ({ hash: _h, ...p }: DemoUser): Profile => p;
  const withClient = <T extends { client_id: string }>(rows: T[]) => {
    const users = read<DemoUser[]>(K.users, []);
    return rows.map((r) => {
      const u = users.find((x) => x.id === r.client_id);
      return { ...r, client: u ? { full_name: u.full_name, company: u.company, email: u.email } : undefined };
    });
  };
  const visible = <T extends { client_id: string }>(rows: T[]) => {
    const u = need();
    return u.role === "admin" ? rows : rows.filter((r) => r.client_id === u.id);
  };

  // File contents live in IndexedDB (localStorage is too small for files).
  const db = () => new Promise<IDBDatabase>((resolve, reject) => {
    const req = indexedDB.open("alfacommit-demo", 1);
    req.onupgradeneeded = () => req.result.createObjectStore("files");
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  const idb = async <T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest): Promise<T> => {
    const d = await db();
    return new Promise<T>((resolve, reject) => {
      const r = fn(d.transaction("files", mode).objectStore("files"));
      r.onsuccess = () => resolve(r.result as T);
      r.onerror = () => reject(r.error);
    });
  };

  return {
    async currentProfile() {
      const u = me();
      return u ? profile(u) : null;
    },
    async signIn(email, password) {
      const users = read<DemoUser[]>(K.users, []);
      const h = await hash(password);
      const u = users.find((x) => x.email === email.trim().toLowerCase() && x.hash === h);
      if (!u) throw new Error("Email or password is not right.");
      localStorage.setItem(K.session, u.id);
    },
    async signUp({ email, password, full_name, company, phone }) {
      const users = read<DemoUser[]>(K.users, []);
      const e = email.trim().toLowerCase();
      if (users.some((u) => u.email === e)) throw new Error("An account with this email already exists. Sign in instead.");
      // Demo only: emails starting with "admin@" get the AlfaCommit team view.
      const u: DemoUser = { id: crypto.randomUUID(), email: e, full_name, company, phone, role: e.startsWith("admin@") ? "admin" : "client", hash: await hash(password) };
      write(K.users, [...users, u]);
      localStorage.setItem(K.session, u.id);
      return false;
    },
    async resetPassword() {
      throw new Error("Password reset emails work once the portal is connected to its backend.");
    },
    async updatePassword(password) {
      const u = need();
      const h = await hash(password);
      write(K.users, read<DemoUser[]>(K.users, []).map((x) => (x.id === u.id ? { ...x, hash: h } : x)));
    },
    async signOut() {
      localStorage.removeItem(K.session);
    },
    async listRequests() {
      return withClient(visible(read<ClientRequest[]>(K.requests, []))).sort((a, b) => b.created_at.localeCompare(a.created_at));
    },
    async createRequest(input) {
      const u = need();
      const r: ClientRequest = { ...input, id: crypto.randomUUID(), client_id: u.id, status: "new", created_at: new Date().toISOString() };
      write(K.requests, [...read<ClientRequest[]>(K.requests, []), r]);
      return r;
    },
    async updateRequestStatus(id, status) {
      if (need().role !== "admin") throw new Error("Only the AlfaCommit team can change the status.");
      write(K.requests, read<ClientRequest[]>(K.requests, []).map((r) => (r.id === id ? { ...r, status } : r)));
    },
    async listClients() {
      const u = need();
      const users = read<DemoUser[]>(K.users, []).map(profile);
      return u.role === "admin" ? users : users.filter((x) => x.id === u.id);
    },
    async listDocuments() {
      return withClient(visible(read<ClientDocument[]>(K.docs, []))).sort((a, b) => b.created_at.localeCompare(a.created_at));
    },
    async uploadDocument(file, meta) {
      const u = need();
      const client_id = u.role === "admin" && meta.client_id ? meta.client_id : u.id;
      const path = `${client_id}/${crypto.randomUUID()}-${safeName(file.name)}`;
      await idb("readwrite", (s) => s.put(file, path));
      const doc: ClientDocument = { id: crypto.randomUUID(), client_id, request_id: meta.request_id || null, category: meta.category, name: file.name, size: file.size, mime: file.type, path, uploaded_by: u.id, created_at: new Date().toISOString() };
      write(K.docs, [...read<ClientDocument[]>(K.docs, []), doc]);
      return doc;
    },
    async documentUrl(doc) {
      const blob = await idb<Blob | undefined>("readonly", (s) => s.get(doc.path));
      if (!blob) throw new Error("This file is no longer stored in this browser.");
      return URL.createObjectURL(blob);
    },
    async deleteDocument(doc) {
      const u = need();
      if (u.role !== "admin" && doc.client_id !== u.id) throw new Error("You can only delete your own files.");
      await idb("readwrite", (s) => s.delete(doc.path));
      write(K.docs, read<ClientDocument[]>(K.docs, []).filter((d) => d.id !== doc.id));
    },
  };
}

/* ------------------------------------------------------------------ */
/* Small UI helpers shared by portal pages                              */
/* ------------------------------------------------------------------ */

/** Sends signed-out visitors to the login page and back here afterwards. */
export async function requireProfile(): Promise<Profile> {
  const p = await (await portal()).currentProfile().catch(() => null);
  if (!p) {
    location.replace(`/portal/login/?next=${encodeURIComponent(location.pathname + location.search)}`);
    throw new Error("redirecting");
  }
  return p;
}

type ElProps<K extends keyof HTMLElementTagNameMap> = Omit<Partial<HTMLElementTagNameMap[K]>, "style"> & { class?: string; style?: string };
export function el<K extends keyof HTMLElementTagNameMap>(tag: K, props: ElProps<K> = {} as ElProps<K>, ...children: (Node | string | null | undefined | false)[]) {
  const { class: cls, style, ...rest } = props;
  const node = Object.assign(document.createElement(tag), rest);
  if (cls) node.className = cls;
  if (style) node.setAttribute("style", style);
  for (const c of children) if (c) node.append(c);
  return node;
}

export function fileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export function shortDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}

export function safeNext(raw: string | null) {
  return raw && raw.startsWith("/") && !raw.startsWith("//") ? raw : "/portal/";
}
