# Room Gateway — Physical runtime and deployment boundary

*5 December 2026 · Runtime investigation, before infrastructure and data-model design.*

> **User:** What I need to understand before you design the room gateway's actual infrastructure and data model is: where does this gateway run? What is the runtime environment?

The Room Gateway should run as an **independent, continuously available software service on a server that RoboThink controls.** It should not run inside Neon, Antigravity, ChatGPT, Claude Code or another agent harness. Distinguish where the room is coordinated from where work is executed.

## 1. Physical architecture

```mermaid
flowchart TD
    subgraph A["Machine A — Linux cloud server"]
      G["Room Gateway — HTTP / MCP / dispatch / permissions"]
      L["Execution ledger — PostgreSQL"]
      S["Scheduler and recovery"]
      G --- L
      G --- S
    end
    subgraph B["Machine B — Dedicated execution workstation"]
      W["Room Worker"]
      W --> N["Antigravity / Neon"]
      W --> C["Claude Code"]
      W --> X["Codex"]
      N --> T["Ordinary ChatGPT.com browser"]
    end
    G <--> W
    G <--> R["Remote provider services — Instinct / Muse / Hermes if separately hosted / Higgsfield / Fal"]
    G <--> E["Business systems — ClickUp / GitHub / GoHighLevel / Drive / Meta"]
    T --> G
    C --> G
    X --> G
```

This is a distributed system. There is no requirement for all agents to physically reside on one computer. Browser dispatch is the user's selected design, not a live-tested unattended integration.

## 2. Runtime placement

| Component | Runtime environment |
|---|---|
| Room Gateway | Proposed Node.js service on Linux cloud server |
| MCP server | Part of the Room Gateway |
| Execution ledger | Proposed PostgreSQL database |
| Neon coordinator | Antigravity on execution machine |
| ChatGPT.com | Signed-in browser on execution machine; inference hosted by OpenAI |
| Claude Code | CLI on execution machine; inference hosted by Anthropic |
| Codex | CLI / App Server on execution machine; inference hosted by OpenAI |
| Hermes | Persistent process on Linux server |
| Instinct | Provider-hosted environment, assumed pending deployment verification |
| Muse | Provider-hosted environment |
| Higgsfield / Fal | Provider-hosted generation services |

Node.js and PostgreSQL are recommendations, not previously locked choices. The physical database can be managed separately. No GPU is required for the gateway; local media processing may require separate capacity.

## 3. Two types of machines

Machine A is the permanent control server: gateway, HTTP/MCP endpoints, scheduler, ledger connectivity and monitoring. No GUI required.

Machine B is replaceable execution capacity: persistent desktop, Antigravity, signed-in browser, Claude Code, Codex and Room Worker. More workers can be added without changing the logical gateway contract.

Antigravity supports macOS, Windows and Linux. Browser capabilities differ by deployment surface and account; SSH or managed remote agents are not automatically equivalent to a local desktop with an authenticated browser. Verify the actual machine, model access, permitted operation and necessary confirmations before production.

## 4. Room Worker

A small ordinary software process on the execution machine retrieves assigned jobs through authenticated outbound HTTPS or a suitable persistent connection, starts the corresponding supported execution mechanism, and reports execution state. Harnesses submit work products via authorised room tools or a trusted adapter.

```mermaid
sequenceDiagram
    participant CU as ClickUp
    participant G as Gateway
    participant W as Room Worker
    participant H as Harness
    CU->>G: Work ready
    W->>G: Retrieve assigned execution
    G-->>W: Work and execution reference
    W->>H: Start execution
    H->>G: Retrieve context and submit result
    G->>CU: Register result
    W->>G: Report execution status
```

The worker does not expose a terminal or browser to the public internet. If it goes offline the gateway remains available; outstanding executions require reconciliation before retry. No credentials in work prompts. Authenticated and scoped worker identity, controlled browser access and explicit permissions remain required.

## 5. Hosting recommendation and alternatives

| Deployment | Assessment |
|---|---|
| Everything on one desktop | Feasible for development; all coordination stops if workstation stops |
| Everything on a Linux VM with a GUI | Feasible candidate for an initial installation; browser/session/GUI compatibility needs validation, shared failure and security boundary |
| Cloud control server + execution workstation | Recommended separation; small independent always-on gateway, replaceable workers |
| Managed serverless gateway + persistent workers | Possible later; use durable external state, queues and appropriate background execution resources; do not rely on an indefinitely running request-based container |

Recommended starting candidate: one ordinary Linux VPS (e.g. Compute Engine) hosting a containerised Node.js gateway, supervised/restarted automatically; PostgreSQL with durable storage and backups (managed service or separate database deployment); HTTPS endpoint for webhooks and authorised MCP/HTTP requests. Start with one dedicated Mac or Linux desktop worker, provisioned with only approved tools. Hermes may be colocated initially or hosted separately, with separate credentials and process isolation. An always-on desktop can be a physical machine or a GUI-capable cloud VM if supported. No need for Kubernetes or multiple cloud servers initially. Do not purchase hardware or choose exact CPU/RAM until workload/concurrency/media requirements are measured.

The cloud provider, region, language, database hosting, worker OS and number of machines have not been locked. An existing workstation can be used for development. Production UK customer data requires suitable data location and access controls; the public GitHub repository is documentation only.

## 6. Why not run the gateway inside Antigravity?

Antigravity is an execution harness. It can host the coordinator's reasoning and call room operations, but the gateway must remain available when no agent is running, when a session fails, or when a machine goes offline. The gateway is ordinary software, not an always-running LLM session.

## 7. Next decision

Agree the runtime boundary first: independent cloud control plane and persistent execution worker(s), versus one combined development machine. Then design gateway/worker interface and execution ledger, not another business workboard. ChatGPT Work remains excluded; no harness/model assignments change.

No infrastructure provisioned, deployment tested or cost measured. Browser access, model entitlements, Instinct/Muse interfaces and live integration are not verified. This turn recommends a runtime topology, not a finished implementation.

## Documentation checked

- [Google Antigravity download and OS requirements](https://www.antigravity.google/download)
- [Antigravity browser use and availability](https://antigravity.google/docs/browser/)
- [Antigravity SSH environments](https://antigravity.google/docs/ssh)
- [Compute Engine overview](https://docs.cloud.google.com/compute/docs/overview)
- [Cloud Run resource model](https://docs.cloud.google.com/run/docs/resource-model)
- [Cloud Run billing and background execution](https://docs.cloud.google.com/run/docs/configuring/billing-settings)

[Previous chapter](15-room-communication-contract.md) · [Reading guide](README.md)
