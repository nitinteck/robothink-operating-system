# Complexity checkpoint — Existing systems before new infrastructure

*5 December 2026 · Architecture reconsideration.*

> **User:** Now we are going into the complexity zone.

I agree. We are beginning to build an orchestration platform rather than a customer acquisition department.

We started with seven existing harnesses, all of which already have substantial capabilities. We have now introduced a gateway, an MCP server, a database, a scheduler, a dispatcher, a worker service and multiple machines.

**Have we actually established that we need any of this additional infrastructure? No.**

I would revisit the architecture before proceeding.

## 1. Can ClickUp itself be the gateway?

ClickUp already represents our common workboard. Why not also use it as the primary communication medium between the harnesses?

```mermaid
flowchart TD
    A["ChatGPT"] <--> W["ClickUp — Work · Inputs · Outputs"]
    B["Claude Code"] <--> W
    C["Codex"] <--> W
    D["Hermes"] <--> W
    E["Instinct"] <-.-> W
    F["Muse"] <-.-> W
    N["Neon / Antigravity — Coordinator"] <--> W
```

Existing systems first. Dashed connections require an integration or intermediary to be established.

Each harness reads its work from ClickUp and writes its results back, using its available tools and authorised access. Neon coordinates through Antigravity. GitHub contains craft instructions. Google Drive contains larger work products. GoHighLevel contains customer information.

We already have most of the logical components of the room.

## 2. What does the simpler architecture look like?

| Requirement | Use existing capability first |
|---|---|
| Store work and track progress | ClickUp |
| Trigger and route work | Neon in Antigravity |
| Launch ChatGPT | User-selected Antigravity browser orchestration |
| Launch CLI-based harnesses | Their existing CLI or SDK |
| Read inputs and return results | Authorised ClickUp connector/API/MCP where available |
| Store craft instructions | GitHub |
| Store files | Google Drive |
| Communicate with humans | Existing WhatsApp / Hermes / Instinct design |
| Verify results | Assigned independent checker |

No separate gateway, execution database, scheduler, worker fleet or dedicated cloud server is required as an initial design assumption. Some configuration or lightweight adapters may be needed. No direct connector access or end-to-end capability is asserted as verified.

## 3. Physical runtime

For the first investigation, use an existing execution machine with Antigravity and the other necessary local harnesses. Ordinary ChatGPT.com remains a remote provider execution environment accessed through the browser. Existing cloud applications retain their own hosting. ClickUp retains work while the machine is offline; work dispatch resumes when the coordinator becomes available. Continuous dispatch is not a confirmed business requirement. If required later, evaluate a scheduled launcher or an always-on workstation before building a separate control plane.

## 4. Preserve the contract, defer the implementation

The communication contract is still useful. It specifies what work means, which inputs it requires, what output counts as complete, and how information requests, verification and approval work. These can initially be conventions on ClickUp cards and their linked work products rather than new API endpoints or database tables.

A work reference and attempt identifier, accepted input version, explicit status, authority and an independent checker remain important. A single coordinator may be used to minimise concurrent claiming risk, but ClickUp conventions alone do not establish atomic claims or strong security boundaries. Do not rely on prompt instructions alone to enforce spend or publication permissions. Keep privileged actions human-approved and outside unverified automation. Do not publish real customer data to the public GitHub repository.

## 5. When do we actually build software?

| Observed problem | Smallest intervention to investigate |
|---|---|
| A harness cannot read or write the workboard | Add a connector or thin adapter for that harness |
| Neon must be manually invoked too often | Add a permitted scheduled or event-triggered launcher |
| Duplicate claims or conflicting updates occur | Add a narrow atomic claim / execution receipt mechanism |
| Repeated recovery or reconciliation is necessary | Add deterministic recovery logic |
| Coordination must continue when the workstation is offline | Evaluate persistent hosting |

These are conditional escalations, not new infrastructure commitments. The original gateway proposal remains in chapter 16 for history and comparison; pause its detailed design.

## 6. Recommended next investigation

Design the room using only existing systems first. Walk through a complete research-to-creative-to-verification workflow on the existing workboard, with two selected harnesses, synthetic data and draft-only work. Determine what can be done by direct read/write access, what needs a human or coordinator, and what specifically fails. Only build an additional component when an observed limitation justifies it.

**Goal:** A functioning acquisition department, not a general-purpose agent orchestration framework.

No actual runtime, connector, browser permission, multi-harness dispatch, or production integration has been tested in this turn. The existing model/harness selections are unchanged; ChatGPT Work remains excluded. This is a simplification recommendation, not a user-approved replacement for the previous deployment design.

[Previous chapter](16-room-gateway-runtime.md) · [Reading guide](README.md)
