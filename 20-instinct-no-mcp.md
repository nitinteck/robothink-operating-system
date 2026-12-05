# Instinct — no MCP infrastructure

*5 December 2026 · User-reported direct product confirmation; supersedes the custom MCP hypothesis in chapter 19.*

> **User:** Instinct says it does not have custom MCP. It does not have an MCP infra.

That settles one important question. **Instinct does not support MCP.** Remove custom MCP connectivity from the implementation options for Instinct, based on the user's direct confirmation. The earlier third-party report is not a sufficient basis for planning.

| Capability | Instinct |
|---|---|
| Native connectors | Available |
| Custom MCP | Not supported, per user's direct product confirmation |
| Direct ClickUp integration | Not established |
| WhatsApp communication | Available |
| Email and Google Workspace | Candidate integration channels |
| Hermes intermediary | Preferred option to investigate |

## Proposed integration

```mermaid
flowchart TD
    I["Instinct — Chief of Staff"] <-->|WhatsApp — proposed message path| H["Hermes — Sol 6.1 High or Gemini Neon"]
    H <-->|ClickUp MCP / API — to test| C["ClickUp — work requests, results and decisions"]
```

Hermes is already a selected harness. It could serve as the communication intermediary without introducing a custom gateway or another database. Instinct uses natural language, while Hermes translates authorised business requests into structured workboard operations and returns summaries.

Example: Instinct requests an investigation into low bookings, Hermes creates a scoped work request in ClickUp, the coordinator routes it to the relevant craft, the accepted result is registered on ClickUp, and Hermes communicates the result reference back to Instinct. Distinct Instinct identities and permissions for Donna and the Chief of Staff remain important.

## Validation before adopting this route

- Verify that Instinct can initiate and receive messages with the intended Hermes identity, not only respond to its human owner.
- Verify that Hermes can read and write the designated ClickUp test area using its supported connection.
- Carry a unique request/work ID and correlate replies. Prevent repeated messages from creating duplicate work. Use explicit sender and permission checks; a message is not itself human approval for spending or publication.
- Confirm that a harmless request, task creation, accepted result and return message work end to end. If WhatsApp agent-to-agent messaging does not work, evaluate supported email or Google Workspace connectors before building anything new.

This is a proposed bridge, not a verified integration. No messages sent, account configuration changed, or live tests performed. Muse remains separately unresolved. ChatGPT Work remains excluded; the model/harness assignments are unchanged.

[Previous chapter](19-instinct-muse-integration.md) · [Reading guide](README.md)
