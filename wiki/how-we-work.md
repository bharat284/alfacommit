# How we work

Every client engagement follows the same path, and each stage produces a branded document from the [templates](templates.md). The stages are a **(guess)** for Bharat to confirm.

```mermaid
flowchart LR
    A["Intake form<br/><small>Client portal</small>"] --> B["Discovery<br/><small>Charter, BRD</small>"]
    B --> C["Proposal<br/><small>SOW, cost estimate</small>"]
    C --> D["Design<br/><small>Design doc, SPO</small>"]
    D --> E["Build and test<br/><small>Test plan, UAT</small>"]
    E --> F["Go-live<br/><small>Run book, handover</small>"]
    F --> G["Operations<br/><small>Run and support</small>"]
    G --> H["Improve<br/><small>Status reports</small>"]
    H -- new change request --> A
```

| # | Stage | Output |
| --- | --- | --- |
| 1 | Intake form | Intake summary, via the client portal |
| 2 | Discovery | Project charter, BRD |
| 3 | Proposal | SOW, cost estimate |
| 4 | Design | Solution design document, SPO |
| 5 | Build and test | Test plan, UAT sign-off |
| 6 | Go-live | Run book, handover |
| 7 | Operations | Run and support |
| 8 | Improve | Status reports; new change requests go back to intake |

Consulting-only work can stop after Discovery or Proposal. Operations-only work can start at Go-live with a handover from the client's current team.
