# Model, harness and inter-harness communication

*5 December 2026 · Architecture investigation. Proposed design, not deployed.*

> **User:** Now we need to figure out how the model and harness talk to each other. This is the most complicated part of this.

There are actually two communication problems here. We should separate them before designing the solution.

| Communication layer | Question |
|---|---|
| Model ↔ Harness | How does Claude Code communicate with Fable, or Hermes with Gemini Neon? |
| Harness ↔ Harness | How does ChatGPT commission work from Claude Code, receive its result and continue its own work? |

The first problem is largely handled by the respective harness providers.

**The second problem is where we need to build our own infrastructure.**

## 1. Understand what happens inside a harness

```mermaid
flowchart TD
    subgraph H["HARNESS"]
      M["Model — Reasoning and decisions"] <--> E["Agent execution loop — Context, tools and permissions"]
      E --- A["Memory"]
      E --- B["Instructions"]
      E --- C["Tools"]
    end
```

When Fable decides that it needs to read a file, Fable does not physically read the file itself. It requests a tool action. Claude Code executes that action and returns the contents to Fable.

The harness manages this loop until the work is completed. OpenAI describes the Codex harness in similar terms: context management, tool execution, permissions and conversation state.

This distinction matters because we do not need to build seven different model execution engines.

## 2. Model-to-harness connectivity

| Harness | Selected model | How the harness obtains model intelligence |
|---|---|---|
| ChatGPT.com | Astra 6.2 High | Native OpenAI-managed connection |
| Claude Code | Opus 5.5 / Fable 5.2 | Native Anthropic model connection |
| Antigravity | Gemini Neon | Native Google-managed connection |
| Codex | Astra 6.2 High | Native OpenAI-managed connection |
| Hermes | Sol 6.1 High / Gemini Neon | Configurable inference provider and model |
| Instinct | Provider-managed | Internal connection |
| Muse | Provider-managed | Internal connection |

Hermes is the notable exception because it allows us to configure different external inference providers. Its documentation also supports request-level model selection.

The exact model availability in each selected harness needs account-level verification. But we do not need to design the underlying inference protocol ourselves.

## 3. How should the seven harnesses communicate?

### Option A — Direct communication

```mermaid
flowchart TD
    A["ChatGPT"] <--> B["Claude Code"]
    A <--> C["Antigravity"]
    A <--> D["Hermes"]
    B <--> C
    B <--> D
    C <--> D
```

Every harness knows how to communicate with every other harness. Seven harnesses could require up to 42 directional connections.

### Option B — Coordinator as intermediary

```mermaid
flowchart TD
    A["ChatGPT"] <--> N["Neon — Antigravity"]
    B["Claude Code"] <--> N
    C["Hermes"] <--> N
    D["Codex"] <--> N
```

Every communication travels through the coordinator. Simpler connections, but Neon becomes a bottleneck if it must reason about every message.

### Option C — Shared communication infrastructure

```mermaid
flowchart TD
    A["ChatGPT"] <--> R["Common Room Interface — Requests · Work state · Results — ClickUp + coordination software"]
    B["Claude Code"] <--> R
    C["Codex"] <--> R
    D["Antigravity"] <--> R
    E["Hermes"] <--> R
    F["Instinct / Muse"] -.-> R
```

Every harness uses the same logical interface. Neon coordinates work; ordinary software transports requests and results.

I recommend Option C.

The principle is that **an agent should not need to know which model or harness performs the next piece of work.**

A ChatGPT creative strategist should be able to request a video. It should not need to know whether the video is being produced through Opus, Claude Code, Higgsfield or Fal.

## 4. An actual example across four harnesses

Suppose RoboThink wants a new Christmas camp advertisement.

```mermaid
flowchart TD
    A["ChatGPT.com · Astra 6.2 High — Develops advertising concept — Creative brief"]
    A --> W1["ClickUp — Record output, check acceptance and release next work"]
    W1 --> B["Claude Code · Opus 5.5 — Reads accepted brief and produces video — Video file"]
    B --> W2["ClickUp — Record output, check acceptance and release next work"]
    W2 --> C["Antigravity · Gemini Neon — Checks video against approved brief — Quality verification"]
    C --> W3["ClickUp — Record output, check acceptance and release next work"]
    W3 --> D["Muse · Internally managed — Deploys authorised advertisement — Meta campaign and ad IDs"]
```

Four different harnesses have collaborated without having a direct conversation with each other.

They have communicated through their work products, their instructions and the shared workboard.

This is how most professional departments operate as well.

## 5. We need a common language for all harnesses

This is more important than the transport mechanism.

Irrespective of whether work is triggered through a browser, command line, API or WhatsApp message, every execution environment must understand the same basic instructions.

| Communication | Meaning |
|---|---|
| Get work | What am I supposed to do? |
| Get context | What information do I need? |
| Request work | I need another specialist to produce something. |
| Request information | I cannot proceed without additional information. |
| Submit result | Here is my completed work. |
| Report failure | I could not complete the work. |
| Request approval | I need authority before proceeding. |
| Verify result | Does the work meet its acceptance criteria? |

These are eight proposed communication primitives. They are independent of the model, harness, campaign and craft.

For example, ChatGPT and Claude Code should both be able to request additional information in exactly the same structured way.

## 6. How do we expose these capabilities?

This is where **MCP becomes particularly useful**.

We could build a RoboThink Room MCP server that exposes the common communication functions to every compatible harness.

```mermaid
flowchart TD
    A["ChatGPT"] --> R["RoboThink Room MCP — get_work · get_context · request_work · request_information · submit_result · report_failure · request_approval · verify_result"]
    B["Claude Code"] --> R
    C["Codex"] --> R
    R --> D["ClickUp"]
    R --> E["GitHub"]
    R --> F["Asset storage"]
```

Instead of explaining to every agent how ClickUp's API works, we give them a tool called `get_work`.

Instead of explaining how a video file should be registered, we give them a tool called `submit_result`.

The MCP server translates those requests into the appropriate operations on the underlying systems. MCP is specifically designed to expose tools, resources and prompts to compatible AI applications.

The same underlying functions could also be exposed through an ordinary authenticated HTTP API for environments that do not support MCP.

Importantly, MCP provides access to the room. It does not, by itself, launch a new ChatGPT browser session or guarantee that another agent will execute a task.

## 7. The physical communication mechanism for each harness

| Harness | Receives work through | Communicates with the room through |
|---|---|---|
| ChatGPT.com | Browser orchestration | Custom MCP or connected tools |
| Claude Code | CLI / Agent SDK | MCP / HTTP API |
| Antigravity | CLI / structured input | MCP / HTTP API |
| Codex | App Server / SDK / CLI | MCP / HTTP API |
| Hermes | API / webhook / WhatsApp | MCP / HTTP API |
| Instinct | WhatsApp, proposed | WhatsApp through the communication gateway; direct integration to investigate |
| Muse | Trigger unresolved | Meta platform records or an integration to investigate |

Antigravity already documents structured input and output, including persistent sessions. Codex has a documented application protocol for starting and resuming threads. Hermes exposes an authenticated API and webhook interface.

The table combines documented interfaces with our proposed integration design. It is not yet evidence that every connection works in RoboThink's accounts.

## 8. Distinguish MCP from agent-to-agent communication

MCP connects a harness to tools and context. A2A is an open agent-to-agent protocol for tasks, messages, artifacts and lifecycle updates. Neither standard automatically makes every proprietary harness an agent endpoint. An adapter or gateway would still be required.

| Mechanism | Purpose in this architecture |
|---|---|
| ClickUp | Authoritative workboard and business work state |
| MCP / authenticated HTTP API | Common room operations and controlled tool access |
| Harness-specific adapter | Launch the selected execution environment |
| A2A | Candidate interoperability standard for explicit agent delegation, not a required dependency |
| GitHub / asset storage | Instructions and durable work products; restricted operational data must not enter this public repository |

We should not introduce A2A simply because it exists. First prove whether the workboard and common room interface are sufficient. Introduce direct consultation only when there is a concrete need that the durable work-card mechanism cannot satisfy.

## 9. The two communication paths

- Dispatch: a work card becomes Ready; the routing service claims it and invokes the selected harness with a unique work and execution reference.
- Work and result exchange: the harness reads assigned inputs via the room interface, submits its artifact or blocker against the same reference, and ends or waits as appropriate. The coordinator releases dependent work after acceptance.

Every operation must have a defined authority. A request for work is not approval to spend money or publish an advertisement. A submitted artifact is not an accepted result. Routine routing, duplicate prevention, retries and recording status belong to deterministic software, not a reasoning model. An execution ledger may be needed for atomic claims; do not add a second authoritative business workboard.

## 10. Next investigation: the room communication contract

Specify the work request, result, status transitions, information request, approval and verification contracts. Define identity, permissions, artifact references, retry and deduplication semantics. Then exercise the same contract across two different harnesses on one synthetic campaign with no customer data or external spending.

**Recommendation:** Validate ChatGPT.com and Claude Code first. Use the same common interface and check that one harness can return an accepted output that the other can retrieve and use. Test a missing input, duplicate notification and rejected output. Confirm account permissions and the selected model in each harness. Do not mark any integration working until the round trip is observed.

**Scope and limitations:** This is a proposed architecture, not a deployed room server. No model/harness selection has changed; ChatGPT Work remains excluded. Exact provider model IDs, account entitlements, browser dispatch permissions, connector availability, Instinct's integration, and Muse's trigger and result path remain unverified. The eight proposed primitives are an initial semantic contract, not final endpoint schemas.

## Documentation reviewed

- [Codex as a platform: agent harness](https://developers.openai.com/blog/codex-as-a-platform)
- [Codex App Server protocol](https://developers.openai.com/siwc/token-sharing-open-source/codex-app-server)
- [Antigravity headless mode](https://antigravity.google/docs/cli/headless/)
- [Hermes API server](https://hermes-agent.nousresearch.com/docs/user-guide/features/api-server)
- [Hermes model providers](https://hermes-agent.nousresearch.com/docs/integrations/providers)
- [Hermes model configuration](https://hermes-agent.nousresearch.com/docs/user-guide/configuring-models)
- [Hermes webhooks](https://hermes-agent.nousresearch.com/docs/user-guide/messaging/webhooks)
- [ClickUp webhooks](https://developer.clickup.com/docs/webhooks)
- [MCP SDK — Host, client and server](https://py.sdk.modelcontextprotocol.io/get-started/first-steps/)
- [A2A protocol specification](https://a2a-protocol.org/latest/specification/)

[Previous chapter](13-unique-harness-register.md) · [Reading guide](README.md)
