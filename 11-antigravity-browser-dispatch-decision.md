# Decision — Antigravity as the ordinary ChatGPT browser dispatcher

*4 December 2026 · User decision and reported capability.*

> **User:** No there are no issues with browser orchestration. Anti-gravity can do it directly if my chatgpt.com is signed in.

We will take browser dispatch through Antigravity as the preferred implementation route for ordinary ChatGPT, based on the user's reported experience. We do not need to solve direct access to an existing ordinary ChatGPT conversation through an API to pursue this design.

## Separate the two execution environments

| Responsibility | Model | Harness |
|---|---|---|
| Dispatch and coordination | Neon | Antigravity |
| Assigned thinking and creative crafts | Astra 6.2 High | Ordinary ChatGPT.com |

Antigravity is the launch mechanism. ChatGPT is the craft execution environment. ClickUp remains the workboard and source of work status. The craft returns its result through its authorised business tools.

```mermaid
flowchart TD
    A["ClickUp — Ready work card"] --> B["Neon in Antigravity — Dispatch"]
    B --> C["Ordinary ChatGPT — Assigned craft"]
    C --> D["Authorised result submission"]
    D --> E["ClickUp — Review"]
    E --> B
```

Example: A customer research card is ready. Neon dispatches the job. The researcher receives the work reference, retrieves the brief, performs research and submits its findings against the card. Neon observes the recorded status in ClickUp rather than reading the conversation output.

The next implementation test is the full round trip: a ready work card, correct dispatch, access to inputs, an output registered on the right card, and independent acceptance. Test a second independent job, a missing-information result and a repeated event without duplicate work.

**Decision status:** Preferred dispatch design selected by the user. The user's signed-in Antigravity environment has not been independently tested in this conversation; unattended access permissions and operating limits are not independently established. Use only permitted access and do not bypass protective controls. ChatGPT Work remains excluded. No craft assignments have changed.

[Previous chapter](10-chatgpt-browser-dispatch.md) · [Reading guide](README.md)
