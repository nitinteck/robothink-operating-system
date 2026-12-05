# Room Communication Contract — Investigation 1

*5 December 2026 · Proposed contract and executable synthetic reference model.*

> **User:** I agree with you. Next investigation.

Our objective is to make seven different harnesses function as **one coordinated department**, without making any particular model or harness indispensable.

**The room communicates about work, not about agents.** When ChatGPT needs a video, it requests a video. It does not request Opus, Claude Code or Higgsfield. Execution choices belong to the room.

```mermaid
flowchart TD
    A["Business language — Craft · Work · Result · Approval"] <--> B["Room communication contract — Request · Retrieve · Submit · Verify"]
    B <--> C["Technical transport — MCP · HTTP · CLI · Browser · WhatsApp"]
```

Business language and the communication contract should remain stable even as transport, models and harnesses change.

## 1. Fundamental objects

| Object | Meaning | Example |
|---|---|---|
| Campaign | Commercial context | Christmas holiday camp |
| Craft | Professional capability | Customer research |
| Work card | A specific piece of required work | Research parents' buying motivations |
| Execution | One attempt to perform that work | ChatGPT session 01 |
| Work product | Something produced by the execution | Customer research report |
| Dependency | Something another piece of work requires | Research before positioning |
| Information request | Specific knowledge gap | Confirm camp dates |
| Approval | Permission to perform a defined action | Authorise £500 of advertising |
| Verification | Assessment against acceptance criteria | Check ad against brief |

Work and execution are different.

```mermaid
flowchart TD
    W["Work W-031 — Produce an advertising image"] --> E1["Execution 001 — ChatGPT — Failed: tool unavailable"]
    W --> E2["Execution 002 — ChatGPT retry — Result submitted"]
```

One work card can have multiple execution attempts without becoming multiple pieces of business work.

## 2. Work card

Every card must contain enough information for an authorised specialist to execute without consulting the coordinator for routine instructions.

> **CHRISTMAS-031 · Revision 1 · Ready**
>
> **Produce a Christmas camp advertisement**
>
> Craft: Creative strategy. Campaign: Christmas camp. Objective: Acquire new bookings. Output: Creative brief.
>
> Inputs: Accepted customer research v2; approved offer v1; brand guidelines v3.
>
> Acceptance criteria: Three distinct advertising concepts, accurate product facts and clear customer propositions.
>
> Authority: Draft material only. No authority to publish or spend.
>
> Resolved execution configuration: Astra 6.2 High — ChatGPT.com.

The model and harness are execution configuration, not the business requirement.

## 3. Common communication functions

| Function | What the agent provides | What the room returns |
|---|---|---|
| get_work | Work and execution ID | Assigned instructions and constraints |
| get_context | Required context references | Authorised versioned information |
| request_work | Required deliverable and reason | New or existing dependent work ID |
| request_information | Specific question and reason | Information request ID |
| submit_result | Output, evidence and execution ID | Submission receipt |
| report_failure | Reason and known side effects | Recorded failure and disposition |
| request_approval | Proposed action, scope and cost | Approval request ID |
| verify_result | Result version, findings and verdict | Recorded acceptance or rejection |

Supporting infrastructure operations: claim work, acknowledge start, renew execution lease, record an authorised decision, cancel/reconcile execution, resolve information, retrieve status. These are separate from the eight specialist-facing semantic operations.

## 4. Inter-harness example

```mermaid
flowchart TD
    A["ChatGPT creative strategy — request_work: additional customer research"] --> B["Room interface — creates W-032 and blocks W-031 on dependency"]
    B --> C["Dispatcher — selects research configuration"]
    C --> D["Independent research execution — submit_result"]
    D --> E["Independent verification"]
    E --> F["Creative strategy resumes — retrieves accepted research"]
```

The original session does not need to remain open. The room retains work, dependencies, accepted inputs and useful intermediate progress. **Agents can stop. The work continues to exist.** The same mechanism works across different harnesses.

## 5. Required records and logical boundaries

| Record | Essential fields |
|---|---|
| Work | work_id, campaign_id, craft_id, revision, objective, input references, output contract, acceptance criteria, dependency IDs, authority policy, work state |
| Execution | execution_id, work_id, work_revision, authenticated worker, resolved model/harness/config revision, input snapshot, state, lease/heartbeat, timestamps, failure or result references |
| Work product | artifact_id, revision, work_id, producing execution, authorised storage reference, content hash when available, media type, evidence, provenance |
| Information request | request_id, work_id/revision, question, reason, owner, resolution and source |
| Approval | approval_id, work_id/revision, action digest, account/target, budget and currency if relevant, approver, decision, expiry, consumption record |
| Verification | verification_id, work_id/revision, artifact revision or digest, verifier, criteria findings, verdict, evidence |
| Message / operation | operation_id, contract_version, work_id, execution_id where relevant, expected revision, payload, server-derived principal, timestamp, idempotency key |

Do not accept a worker identity merely because a model typed it. Authentication and resource authorisation must be enforced by the service. Pin accepted input and artifact versions. Use opaque references, not secrets or public links to private data. Record actual execution provenance separately from requested configuration.

Example execution envelope (synthetic):

```json
{"contract_version":"0.1","operation_id":"op-001","work_id":"CHRISTMAS-031","work_revision":1,"execution_id":"E-001","payload":{"artifact_refs":["artifact:creative-brief:v1"],"summary":"Three concepts submitted"}}
```

The gateway authenticates the caller, validates schema and authority, checks current revision and execution ownership, records a durable result, and returns an unambiguous receipt. A duplicate operation with the same payload returns its original receipt; the same key with a different payload is a conflict. Rejected submissions do not mutate accepted work. Use JSON schemas for inputs and outputs; define stable error codes and retryability. Proposed codes: FORBIDDEN, STALE_EXECUTION, DEPENDENCY_NOT_ACCEPTED, INPUT_REQUIRED, APPROVAL_REQUIRED, CONFLICT, RETRYABLE_FAILURE, RECONCILE_REQUIRED.

## 6. Two separate state machines

```mermaid
flowchart TD
    A["Planned"] --> B["Ready"]
    B --> C["In progress"]
    C --> D["Blocked"]
    D --> B
    C --> E["Submitted"]
    E --> F["Accepted"]
    E --> G["Revision required"]
    G --> B
    C --> H["Failed"]
    H --> B
    C --> I["Reconciliation required"]
    I --> J["Confirmed outcome or authorised retry"]
```

Cancellation may be requested before terminal acceptance, but external actions already initiated must be reconciled rather than assumed undone. Acceptance is a business decision; completion is an execution state. Execution attempts separately track claimed, started, submitted, blocked, failed, cancelled, expired or uncertain. The accepted result is pinned to a work revision. A changed input requires explicit impact assessment and invalidation of affected approvals/dependencies; never silently replace accepted inputs of running work. Retrying an execution does not by itself revise work; new facts or corrections do.

## 7. Deterministic authority and dispatch

| Decision | Responsible party |
|---|---|
| Is the card eligible and are dependencies accepted? | Coordination software |
| Select ordinary configured execution path | Routing table / software |
| Resolve ambiguous work and exceptions | Neon |
| Produce work | Assigned craft |
| Accept work | Authorised independent checker (maker ≠ checker) |
| Approve external spend/publish | Authorised human or explicitly delegated policy |
| Perform authorised action | Assigned executor, through enforced action gateway |
| Record outcome | Gateway and workboard |

ClickUp is the business workboard. A small execution ledger handles atomic claims, leases, event deduplication, attempt provenance, command receipts and reconciliation. It is not a second editable workboard. On authenticated ClickUp webhook receipt, persist the event, acknowledge quickly, read current work state, then atomically claim an eligible revision. ClickUp documents signed webhooks, a webhook_id:history_item_id key where available, and failed delivery events that are not replayed; periodic reconciliation is therefore necessary. Separate event deduplication from unique active execution claim. Do not use a model to decide whether a duplicate is a duplicate. Persist an outbox for ClickUp write-back; retry and reconcile partial failures. Avoid claiming a cross-system transaction or exactly-once external side effects. A failed or ambiguous external action must be checked against authoritative platform records before any retry. Production dispatch and side-effect controls require live validation.

## 8. What gets sent through each harness

| Harness | Launch route | Room operations |
|---|---|---|
| ChatGPT.com ordinary Chat | Selected Antigravity browser orchestration; reported, not live-verified | Authorised MCP/connected tool |
| Claude Code | CLI/SDK | MCP or authenticated HTTP |
| Antigravity | CLI/structured execution | MCP or HTTP |
| Codex | App Server/SDK/CLI | MCP or HTTP |
| Hermes | API/webhook/message | MCP or HTTP |
| Instinct | WhatsApp proposed | Gateway with verified identity and explicit request reference |
| Muse | Unresolved | Platform evidence or adapter; human-assisted only until verified |

A launch may contain only a work reference plus a run reference and instructions to retrieve work using authorised access. The room should not copy credentials into prompts. The gateway enforces scoping; a run reference is not itself authority. If a harness cannot support run-scoped access, use a trusted adapter or human-assisted path until verified.

## 9. Executable synthetic contract exercise

I ran a single-process in-memory reference model against fictional Christmas research, video and distribution work. No external service or real spend was invoked. The worker labels are simulated, not live ChatGPT, Claude Code, Muse or Neon executions.

**22/22 checks passed.**

- PASS — Duplicate webhook returns existing attempt (PASS)
- PASS — Distinct event cannot claim active work (NOT_CLAIMABLE)
- PASS — Wrong worker cannot retrieve inputs (FORBIDDEN)
- PASS — Dependent work cannot start before acceptance (DEPENDENCY_NOT_ACCEPTED)
- PASS — Missing information blocks work (PASS)
- PASS — Blocked work cannot be dispatched without answer (INPUT_REQUIRED)
- PASS — Unauthorised actor cannot resolve question (FORBIDDEN)
- PASS — Authorised answer creates a new revision (PASS)
- PASS — Late output from previous attempt rejected (STALE_EXECUTION)
- PASS — Research submission is not acceptance (PASS)
- PASS — Maker cannot approve its own result (FORBIDDEN_REVIEW)
- PASS — Independent rejection creates correction revision (PASS)
- PASS — Stale verification rejected (STALE_RESULT)
- PASS — Accepted output unlocks another harness (PASS)
- PASS — Second harness receives exact accepted revision (PASS)
- PASS — Accepted creative does not authorise publishing (APPROVAL_REQUIRED)
- PASS — Non-human cannot issue approval (FORBIDDEN)
- PASS — Approval cannot be used for a higher budget (APPROVAL_REQUIRED)
- PASS — Exact approved action can be initiated (PASS)
- PASS — Consumed approval cannot be used twice (APPROVAL_REQUIRED)
- PASS — Unknown external outcome goes to reconciliation (PASS)
- PASS — Uncertain publication cannot be blindly retried (NOT_CLAIMABLE)

[Reference model](contracts/room-contract-simulation.js) · [Actual run results](contracts/room-contract-simulation-results.json). Run locally with `node contracts/room-contract-simulation.js`.

The exercise validates only the encoded reference rules. It does not validate real permissions, concurrency, durable state, all eight methods, schema coverage, actual result submission, expiry/revocation, all failure types, or the provider integrations. The in-memory implementation is illustrative, not production code. The synthetic spend action only marks an in-memory flag.

## 10. Conclusion and next investigation

Adopt the contract as a candidate, not a final implementation specification. Build the thin Room Gateway and one shared execution ledger, behind MCP/HTTP and launch adapters, with explicit capability scopes. First live acceptance exercise: an ordinary ChatGPT work card returns a draft via the gateway, a different approved harness retrieves that accepted version, and the reviewer records a decision. Test missing input, duplicate event, stale revision, rejection, and failed write-back with fake campaign data. No customer data, campaign publishing or real spend. Preserve the selected harness/model register. ChatGPT Work remains excluded. Instinct and Muse integration remain open; do not assume browser dispatch permission or availability merely from the design.

The new architectural question is where to locate the gateway and execution ledger and how to project the contract onto the actual ClickUp task schema without duplicating business state. Then prove a two-harness round trip before scaling to all 25 crafts.

## Sources reviewed

- [ClickUp webhooks](https://developer.clickup.com/docs/webhooks)
- [ClickUp webhook health](https://developer.clickup.com/docs/webhookhealth)
- [ClickUp webhook signatures](https://developer.clickup.com/docs/webhooksignature)
- [A2A specification, task states and authorisation](https://a2a-protocol.org/v1.0.0/specification/)
- [A2A task lifecycle, artifact revisions](https://a2a-protocol.org/v1.0.1/topics/life-of-a-task/)

The contract borrows concepts from these standards but does not require A2A adoption. MCP and HTTP are transport choices, not the business ontology.

[Previous chapter](14-harness-communication.md) · [Reading guide](README.md)
