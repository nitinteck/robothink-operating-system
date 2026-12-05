# ClickUp-centred implementation

*5 December 2026 · Investigation and recommended configuration. No live ClickUp workspace changes.*

> **User:** Investigate further on how to do this implementation with clickup in the center

## Conclusion

ClickUp can provide the shared workboard, communication medium, basic workflow engine and human dashboard. Its official hosted MCP server can provide read/write tools to compatible harnesses. Antigravity supplies coordination, including a candidate native scheduling mechanism. Start with configuration of existing products, not a separate Room Gateway, database, worker fleet or control server. Add infrastructure only for an observed gap.

## 1. Revised architecture

```mermaid
flowchart TD
    A["Antigravity — Neon — Coordination / execution triggering"] <--> C["ClickUp — Workboard / Communication / Workflow / Automations / Official MCP / Dashboard"]
    C <--> H["ChatGPT.com ordinary Chat — official app"]
    C <--> B["Claude Code — MCP"]
    C <--> X["Codex — MCP candidate"]
    C <--> E["Hermes — MCP / API candidate"]
    C <-.-> I["Instinct — integration pending"]
    C <-.-> M["Muse — integration pending"]
    H --- G["GitHub — craft knowledge"]
    B --- G
    H --- D["Google Drive — work products"]
    B --- D
    C --- R["GoHighLevel — customer data references"]
```

The infrastructure is largely provided by existing products. Our responsibility is to configure them and establish a common way of working. Dashed links are unresolved.

## 2. ClickUp structure

One permanent Customer Acquisition Room Space:

```text
RoboThink Workspace
└── Customer Acquisition Room (Space)
    ├── Campaigns (List)
    ├── Common Workboard (List)
    ├── Information & Decisions (List)
    └── Room Operating Manual (Doc)
```

Campaigns contain objectives, commercial constraints and links to accepted context. The common workboard holds all 25 crafts, across campaigns. Information & Decisions holds questions and approvals with a responsible owner. The manual defines the conventions, craft register and GitHub instruction links. Avoid 25 Lists; use craft and campaign fields and native views.

## 3. Example common workboard

| ID | Work | Campaign | Craft | Status | Harness |
|---|---|---|---|---|---|
| W-101 | Research parents' buying motivations | Christmas camp | Research | In progress | ChatGPT.com |
| W-102 | Develop positioning | Christmas camp | Positioning | Waiting | ChatGPT.com |
| W-103 | Produce promotional video | Christmas camp | Video production | Waiting | Claude Code |
| W-104 | Analyse enquiry conversion | Weekly classes | Diagnosis | Ready | Claude Code |
| W-105 | Build birthday booking page | Birthday parties | Engineering | Review | Antigravity |
| W-106 | Confirm campaign dates | Christmas camp | Context | Accepted | ChatGPT.com |
| W-107 | Review advertising proposition | Weekly classes | Verification | Ready | Antigravity |

Fictional illustrative records, not existing ClickUp tasks. Native List/Board views can group or filter by campaign, craft, harness, status, assignee and priority. Maintain one workboard.

## 4. Communication primitives as native operations

| Our contract | ClickUp implementation |
|---|---|
| Get work | Read task details |
| Get context | Read linked tasks, Docs and attachments |
| Request work | Create a related task |
| Request information | Comment or create assigned question |
| Submit result | Attach output or add a document link |
| Report failure | Update status and record reason |
| Request approval | Create assigned approval task |
| Verify result | Record review and update work status |

ClickUp's official MCP tools include task creation, updates, custom fields, comments, docs, attachments and links. Its REST API supports dependencies. A related-task link is not the same as a blocking dependency: use the actual relationship or check the explicit prerequisite IDs. Use UI or REST for operations missing from the MCP tool list. No custom server is necessary for these initial operations. The hosted service uses OAuth and acts with the authenticated user's permissions.

## 5. Triggering the coordinator

Antigravity documents three relevant mechanisms:

| Mechanism | Scope |
|---|---|
| /schedule | Wakes the existing conversation; conversation-scoped |
| /automation | Persistent recurring automation, starts a fresh agent conversation on each run |
| Sidecars | Background processes managed alongside Antigravity |

Proposed first automatic route: one native Antigravity automation, checking the ClickUp Ready and Needs Attention views periodically. Example interval 15 minutes; not a locked business SLA. If no work, end. If eligible work exists, dispatch only the configured capacity and write the execution reference and status to ClickUp. Results can be submitted asynchronously by the crafts.

```mermaid
flowchart TD
    A["Antigravity automation — every 15 minutes, illustrative"] --> B["Read actionable work from ClickUp"]
    B --> C{"Eligible work?"}
    C -->|No| D["End execution"]
    C -->|Yes| E["Check dependencies, permissions, dispatch status"]
    E --> F["Record dispatch marker, launch selected harness"]
    F --> G["Record launch receipt / uncertain outcome"]
    G --> D
```

Antigravity's native automation is documented with Flash Lite, Flash and Pro tiers, not a verified Neon selection. Verify whether preferred Neon can be selected or invoked separately. Do not silently change the coordinator model. Verify non-overlapping runs, browser availability and scoped permissions; unattended actions requiring approvals may be denied. The schedule config persists, but that is not proof that a local machine can execute jobs while powered off. Native scheduling avoids provisioning another server solely to test the loop. No automation has been created.

Alternative if event latency proves important: ClickUp status-change Automation webhook to an already available, authorised HTTPS receiver. ClickUp does not directly launch a local CLI/browser merely because a webhook exists. Only add a receiver/adapter if required. ClickUp Super Agents and Agent Workflows also provide native trigger and workflow capabilities; they are not selected replacement craft models/harnesses. Evaluate only if they eliminate a demonstrated gap.

## 6. Native ClickUp automations

| Trigger | Proposed action |
|---|---|
| New work card | Apply a standard work-card template |
| Task unblocked | Flag candidate for eligibility review |
| Output submitted | Notify or assign independent reviewer |
| Missing information reported | Notify the responsible person |
| Work overdue | Notify coordinator |

Use native conditions to prevent loops and restrict actions to appropriate work types and states, subject to plan availability. Unblocked does not mean authorised: check accepted input revisions and approvals before dispatch. Configure acceptance as the successful terminal status; a cancelled prerequisite must not release dependent work. Native dependency warnings are not a hard authorisation lock. Task templates can capture reusable work patterns and dependencies; use common fields rather than inadvertently duplicating same-name fields.

## 7. Seven harnesses, direct connections first

| Harness | Connection | Evidence status |
|---|---|---|
| ChatGPT.com ordinary Chat | Official ClickUp app | Vendor-documented setup; account write tools and confirmations untested |
| Claude Code | Official ClickUp MCP | Vendor-documented setup; login/read/write untested |
| Antigravity | Official ClickUp MCP | Vendor-documented setup; login/read/write untested |
| Codex | Remote MCP | Compatible mechanism; ClickUp OAuth and tool calls untested |
| Hermes | Remote MCP with OAuth | Compatible mechanism; connection untested |
| Instinct | WhatsApp via Hermes or supported integration | Pending |
| Muse | Platform integration or human-assisted handoff | Pending |

ClickUp endpoint: https://mcp.clickup.com/mcp

Claude Code setup:
```bash
claude mcp add --transport http clickup https://mcp.clickup.com/mcp
```
Then authenticate via /mcp in an authorised session.

Antigravity's mcp_config.json server entry:
```json
{"mcpServers":{"clickup":{"serverUrl":"https://mcp.clickup.com/mcp"}}}
```
Complete the supported authentication flow. ChatGPT setup: find official ClickUp app in the app directory, connect the intended workspace, select the app in ordinary Chat. Current plugin search in this chat returned no matching entry; this does not negate the documented app availability in other accounts/surfaces. Use the documented setup in the target account. Do not assume write permissions or unattended confirmations. ChatGPT Work remains excluded.

## 8. Minimal actual work card

Use ClickUp native fields where possible. Add only fields that have an operational purpose.

| Field | Representation |
|---|---|
| Work ID | Native ClickUp task ID |
| Name, priority, due date, assignee, status | Native task fields |
| Campaign | Relationship to campaign task |
| Craft | Dropdown (25 approved craft IDs) |
| Harness / model | Resolved configuration, reference to agreed register; not a business requirement |
| Instructions and acceptance criteria | Task description with links to versioned GitHub instructions and accepted inputs |
| Prerequisites | Native task dependencies |
| Execution reference / revision | Small custom text field(s) |
| Result | Document/file link or attachment |
| Progress, questions, receipts, review verdict | Comments or linked Information & Decisions cards |

Example W-101: research parents' buying motivations; link the Christmas campaign brief; require an evidence-backed report, sources, limitations and three actionable insights. Write the result link and attempt reference, then mark Review, not Accepted.

Start with Waiting, Ready, Dispatched, In Progress, Review, Accepted, Blocked and Needs Attention. A rejected result returns to Ready with correction notes and a revised input/acceptance snapshot where necessary. A failed or ambiguous launch goes to Needs Attention, not directly back to Ready. Do not force an elaborate state machine or duplicate execution ledger before proving the operating loop.

## 9. Complete work transfer

```mermaid
sequenceDiagram
    participant C as ClickUp
    participant N as Neon / Antigravity
    participant H as ChatGPT
    participant R as Independent reviewer
    participant V as Claude Code
    N->>C: Read Ready cards; record dispatch reference
    N->>H: Start permitted ordinary Chat job with exact task reference
    H->>C: Read task, inputs, instructions
    H->>C: Submit report link and mark Review
    R->>C: Record acceptance
    N->>C: Check dependent task and accepted inputs
    N->>V: Start CLI execution for dependent task
    V->>C: Read accepted research and task brief
    V->>C: Submit draft deliverable and mark Review
```

No agent-to-agent conversations are required. Use the work ID, not a generic request to pick any job. The coordinator observes ClickUp, not the ChatGPT response stream. Large outputs remain in authorised Drive storage. Browser launch is the user's preferred mechanism, not independently verified as supported unattended access. Start with permitted human-initiated sessions and confirm the read/write loop; test automatic launch with applicable permissions subsequently.

## 10. Operational safeguards without a gateway

Use a single dispatcher initially. Before launch, record unique attempt reference, status and selected harness; re-read the record before proceeding. Do not launch a card already marked Dispatched/In Progress. If the launch outcome is uncertain, reconcile it before retry. Keep an append-only convention for attempt and review comments, and pin accepted artifact references. Neither task comments nor read-then-update provide atomic locking or tamper-proof audit. Prevent overlapping dispatcher runs operationally, and add a narrow locking mechanism only when concurrent claims are required or observed. Use distinct authenticated identities/permissions for producers and reviewers where available; maker-checker instructions alone are not a security boundary. Keep publication and spend outside this initial draft-only workflow. ChatGPT can require user confirmation for write actions; respect confirmations, do not bypass them.

Rate and cost checks: without Everything AI, ClickUp documents daily per-person MCP allowances of 300 on Core/Unlimited and 1,000 on Business, with differing higher tiers. With Everything AI, applicable API limits govern. Fifteen-minute continuous polling would imply 96 checks per day at one call per check; five-minute polling implies 288, before task reads/writes. Actual calls may be higher. Plan availability and pricing are not assumed for RoboThink. ClickUp Automation quotas and condition/webhook features also depend on the plan. Inspect usage rather than choose a production cadence now.

## 11. Minimal implementation and acceptance tests

| Stage | What to configure | Acceptance evidence |
|---|---|---|
| 1 | Space, three Lists, manual, common fields, statuses, views | Humans see the same tasks and campaign grouping |
| 2 | Connect ClickUp to Antigravity, ChatGPT and Claude Code | Each authorised client reads the same sample task and writes a permitted comment to it |
| 3 | Research card and dependent video/script card using fictional data | First harness submits result; independent review accepts; second harness reads exact accepted output and returns its draft |
| 4 | Native ClickUp automations | New work templating, review routing and dependency handling work without premature releases |
| 5 | Antigravity native scheduled coordinator | Correct model/permissions, no overlapping runs, empty queue exits, ready job dispatched once, uncertainty visible, tested local browser availability |
| 6 | Extend existing connection pattern to Codex/Hermes; investigate Instinct/Muse | Verified individual paths; human-assisted unresolved paths |

Acceptance cases: wrong task, missing info, rejected work, stale output, duplicate dispatch, failed launch, missing output, denied write confirmation and offline workstation. No live advertising spend or customer PII. First configure and execute the draft-only work transfer manually, then test automation. Do not require all seven harnesses to be online before testing the existing integrations.

## 12. Runtime and decision

Existing ClickUp cloud service + existing workstation with Antigravity/Claude Code/Codex and ordinary ChatGPT browser + existing hosted business services. No new VPS, DB, custom MCP or independent gateway is proposed as a prerequisite. The selected model register remains unchanged. Antigravity scheduling and ClickUp integration configuration must be tested in the intended accounts, particularly exact model availability and supported browser operation. Work can remain queued when the machine is unavailable.

The next step should be actual configuration of the ClickUp Space and the three documented MCP connections, followed by a complete draft-only work transfer. Only add software for a demonstrated gap.

**Limitations:** Documentation investigation only; no authenticated ClickUp workspace was available in this chat, no configuration or live test has been performed. The plugin directory search did not return ClickUp. The proposed hierarchy, statuses, example cadence and automation rules are recommendations, not locked user choices. The existing selected harnesses are not replaced. No public repository customer data.

## Sources

- [Official ClickUp MCP server, OAuth and limits](https://developer.clickup.com/docs/connect-an-ai-assistant-to-clickups-mcp-server)
- [ClickUp MCP setup — ChatGPT, Claude Code, Antigravity](https://developer.clickup.com/docs/connect-an-ai-assistant-to-clickups-mcp-server-1)
- [ClickUp MCP tools](https://developer.clickup.com/docs/mcp-tools)
- [ClickUp tasks and dependencies API](https://developer.clickup.com/docs/tasks)
- [ClickUp task templates](https://help.clickup.com/hc/en-us/articles/6309918176535-Use-task-templates)
- [ClickUp automation triggers](https://help.clickup.com/hc/en-us/articles/6312128853015-Use-Automation-Triggers/)
- [ClickUp automation actions](https://help.clickup.com/hc/en-us/articles/6312097314199-Use-Automation-Actions/)
- [ClickUp automation limits](https://help.clickup.com/hc/en-us/articles/23477062949911-Automations-feature-availability-and-limits)
- [ClickUp dependency warnings](https://help.clickup.com/hc/en-us/articles/6304410420759-Dependency-Warnings)
- [ClickUp automation webhooks](https://help.clickup.com/hc/en-us/articles/35313844961943-Integrate-ClickUp-using-Automation-webhooks)
- [ClickUp Agent Workflows](https://help.clickup.com/hc/en-us/articles/44785851374487-Create-and-run-an-Agent-Workflow)
- [Antigravity native automation](https://antigravity.google/docs/commands/automation/)
- [Antigravity schedule](https://antigravity.google/docs/commands/schedule/)
- [Antigravity sidecars](https://antigravity.google/docs/sidecars)
- [Antigravity browser availability](https://antigravity.google/docs/browser)
- [Antigravity features and model tiers](https://antigravity.google/docs/cli/features)
- [Hermes MCP OAuth](https://hermes-agent.nousresearch.com/docs/user-guide/features/mcp)
- [Codex remote MCP example](https://developers.openai.com/learn/docs-mcp)
- [ChatGPT app connections and write confirmations](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt)

[Previous chapter](17-complexity-checkpoint.md) · [Reading guide](README.md)
