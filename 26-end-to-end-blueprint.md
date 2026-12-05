# RoboThink UK — Customer Acquisition Operating System

*Consolidated architecture and granular implementation blueprint · December 2026*

> **User request:** Full end-to-end distillation: goal, what, why, how, tools, infrastructure, models, harnesses, communication, crafts and granular implementation plan.

This is the current reading guide for implementation. It consolidates the latest decisions from chapters 01–25, not all historical alternatives. Previous chapters remain unchanged. No live deployment has been completed.

# Part I — Goal, what and why

## 1. Goal

Build a permanent customer acquisition department for RoboThink that executes, monitors and continuously improves customer acquisition across multiple products and campaigns using AI agents, humans and existing software. Reduce the dependency on Nitin personally coordinating every piece of work. The room is permanent; campaigns enter and leave it. Holiday camps, weekly classes, birthday parties and other opportunities share the same professional capabilities.

```mermaid
flowchart TD
    A["Holiday camps"] --> R["Customer Acquisition Room — permanent capabilities"]
    B["Weekly classes"] --> R
    C["Birthday parties"] --> R
    D["Other products"] --> R
    R --> O["Customers · Bookings · Revenue · Learning"]
```

## 2. What we are building

A professional department (25 crafts), a common workboard (ClickUp), execution environments (existing AI harnesses and humans), coordination (Neon), and a human interface (Nitin's ordinary ChatGPT and existing communication channels). Not a new general-purpose orchestration platform.

## 3. Why work-first

| Agent-first | Work-first |
|---|---|
| Create agents and connect them | Define the department's work |
| Broad agent roles | Specific crafts and deliverables |
| Conversation exchange | Work-product exchange |
| Context trapped in conversations | Shared business systems |
| Agents must stay active | Work persists independently |
| Replacing an agent can break the system | Replaceable execution configurations |

## 4. Three simultaneous types of work

- Build an acquisition mechanism: research → design → build → launch.
- Acquire customers: reach → enquiry → follow-up → booking.
- Improve acquisition: measure → diagnose → propose intervention → authorise → implement → evaluate → retain learning.

# Part II — How the room works

## 5. Common workboard

One permanent ClickUp Space, three Lists (Campaigns, Common Workboard, Information & Decisions), and a Room Operating Manual. Use views and fields to group by campaign, craft, priority, harness or status rather than creating a separate board per agent or product. GitHub stores versioned craft instructions; controlled Drive stores work products; GoHighLevel stores customer operations; identify authoritative booking/payment systems separately. Operational data and credentials do not belong in this public GitHub repository.

```mermaid
flowchart TD
    U["Understand"] <--> W["ClickUp — common workboard"]
    D["Design"] <--> W
    P["Produce"] <--> W
    O["Operate"] <--> W
    I["Improve"] <--> W
    L["Learn and control"] <--> W
```

## 6. Work card

Work is not an execution attempt. Work persists while an individual conversation or process can end, fail or be retried.

> **Example W-103 — Produce Christmas camp advertising video**
>
> Campaign: Christmas robotics camp. Craft: CA-15. Goal: Increase paid bookings. Inputs: accepted creative brief, script, shot plan, brand and reference assets. Instructions: GitHub craft package revision. Output: generated clips and file references. Acceptance: conforms to approved shot plan and factual/brand requirements. Authority: draft production within approved generation limits; no ad publication. Profile: Opus 5.5 / Claude Code. Attempt: assigned at dispatch. Review: independent checker.

Use native task ID, status, assignee, priority, due date and relationships; add only useful craft, configuration/reference, revision/attempt and result fields. Put detailed instructions and acceptance in description, results in restricted artifact links, evidence and decisions in comments or linked cards. Pin accepted input revisions. A work-card reference is not permission.

## 7. Work generation

New work comes from objectives, accepted dependencies, business events or specialist discoveries. Campaign blueprints describe required work products; create only missing or outdated work, reuse valid accepted artifacts. When a specialist needs something else, create a dependent work request; block original work until accepted input is available. The original conversation may end and the task can resume later in another execution.

## 8. Lifecycle and authority

```mermaid
flowchart TD
    W["Waiting"] --> R["Ready"]
    R --> D["Dispatched"]
    D --> P["In progress"]
    P --> S["Review"]
    S --> A["Accepted"]
    S -->|Correction| R
    P --> B["Blocked"]
    B -->|Authorised answer| R
    P --> F["Needs Attention"]
    F -->|Reconciled outcome / safe retry| R
```

Separate result submission, independent acceptance and authorisation for spend/publish. Record attempt references and exact artifact versions; late outputs do not overwrite accepted work. A single non-overlapping dispatcher initially reduces conflict, but ClickUp read-then-update is not atomic locking. Do not assume exactly-once external actions. If publication outcome is unknown, inspect authoritative platform state before retrying. Maker/checker must use actual authorisation, not just role labels in a prompt. Native tool permissions and approval confirmations remain enforced.

# Part III — Model, harness, tools and infrastructure

## 9. Terminology

Model = intelligence; harness = working environment managing model, context, permissions and tools; craft = professional capability; agent = configured execution of craft; tool = external capability; runtime = physical/cloud host of harness client; trigger = starts execution; workboard = durable business work record. Example video generation: Opus 5.5 in Claude Code on Hetzner, launched by CLI, using Higgsfield/Fal and versioned craft instructions, accessing ClickUp and returning controlled storage references.

## 10. Seven unique harnesses

| Harness | Model configuration | Tools / integrations | Trigger | Runtime |
| --- | --- | --- | --- | --- |
| ChatGPT.com ordinary Chat | Astra 6.2 High | ImageGen, web, GitHub, ClickUp, MCP | Antigravity browser orchestration | Browser on Hetzner if validated |
| Claude Code | Opus 5.5 / Fable 5.2 | Higgsfield, Fal, MCP, CLI, business data | CLI / Agent SDK | Hetzner |
| Antigravity | Gemini Neon | Browser, MCP, CLI | Native automation / CLI | Hetzner |
| Codex | Astra 6.2 High | ImageGen, GitHub, MCP, CLI | App Server / SDK / CLI | Hetzner |
| Hermes | Sol 6.1 High or Gemini Neon | WhatsApp, MCP, API | Message / webhook / API | Hetzner, independent process |
| Muse | Provider-managed | Meta, GoHighLevel, custom connectors | Native schedule or verified-owner email; validate | Provider cloud |
| Instinct | Provider-managed | Native connectors, messaging | Deferred to user | Provider cloud; deferred |

These are user-selected model labels, not verified provider identifiers or available entitlements. Human customer conversion is not an eighth harness. No ChatGPT Work. Instinct is deferred to the user; no mandatory Hermes bridge. Fable/Claude Code or Astra/ordinary ChatGPT are executive intelligence options.

## 11. Shared tools

| System | Purpose |
| --- | --- |
| ClickUp | Common workboard, workflow and visibility |
| GitHub | Versioned craft instructions and operating records |
| GoHighLevel | Customer records, enquiries and conversion |
| Google Drive | Controlled artifact storage |
| Meta Ads | Distribution and advertising performance |
| Booking/payment records | Authoritative commercial outcomes; exact systems to confirm |
| ImageGen | Managed image generation |
| Higgsfield / Fal | Lower-cost video models subject to quality and approved cost |
| FFmpeg | Local video processing |
| WhatsApp | Human communications |
| Hetzner VPS | Execution runtime |
| Secure MCP Tunnel | Private connection from Nitin's ChatGPT |
| Local CLI MCP | Restricted local execution interface |

No custom Room Gateway, new orchestration database, fleet, Kubernetes or custom scheduler is an initial requirement. Add components only when an observed gap justifies them.

# Part IV — Physical runtime and communication

## 12. Physical architecture

```mermaid
flowchart TD
    N["Nitin — ordinary ChatGPT"] <--> T["Private RoboThink Local CLI plugin / OpenAI Secure MCP Tunnel"]
    N <--> W["ClickUp — common workboard"]
    N -.- I["Instinct — deferred personal/executive communication"]
    subgraph H["Existing Hetzner VPS"]
        TC["Official tunnel-client"] <--> MCP["Restricted local CLI MCP server"]
        MCP --> A["Antigravity — Neon / coordinator"]
        MCP --> C["Claude Code"]
        MCP --> X["Codex"]
        MCP --> E["Hermes — independent messaging service"]
        A --> B["Chrome — ordinary ChatGPT.com"]
        A --> C
        A --> X
    end
    T <--> TC
    A <--> W
    B <--> W
    C <--> W
    X <--> W
    E <--> W
    M["Muse — managed cloud"] <-.-> W
    W --- G["GitHub / controlled Drive / GoHighLevel / Meta / booking and payment records"]
    C --- V["Higgsfield / Fal"]
```

The VPS hosts clients, browser and services, not local large-model inference. Provider models execute remotely. Verify host capacity and persistent permitted authenticated browser operation. If the browser cannot reliably run on Hetzner, retain CLI tools there and use an existing workstation for browser-dependent work. No hardware purchase until measured.

## 13. Two communication paths

Work communication uses ClickUp as the shared record. Execution triggering uses existing browser/CLI/SDK/API/native scheduling and the optional tunnel. A harness reads the assigned work and writes the result directly where supported. No mandatory agent relay. The previous eight communication primitives are conventions mapped to ClickUp: get work, get context, request work, request information, submit result, report failure, request approval, verify result. They need not become custom endpoints.

| Harness | Starts through | Reads / returns through |
| --- | --- | --- |
| ChatGPT.com | Antigravity browser orchestration (selected; permitted access unverified) | ClickUp connector, GitHub, artifact references |
| Claude Code | CLI / SDK | ClickUp MCP / API |
| Antigravity | Native automation / CLI | ClickUp MCP / API |
| Codex | App Server / SDK / CLI | ClickUp MCP / API |
| Hermes | Incoming message / API / webhook | ClickUp MCP / API and WhatsApp |
| Muse | Native schedule or verified owner initiation | Proposed direct custom ClickUp connector; Meta records |
| Instinct | Deferred | Deferred |
| Human | ClickUp assignment or GHL opportunity | GoHighLevel / ClickUp |

A specialist receives a short prompt with an exact work ID and execution ID, then retrieves instructions, accepted inputs, authority and criteria from ClickUp and GitHub. It stores artifacts in controlled storage and submits references for review. Report blocked information or failure explicitly. No secret in the prompt and no general queue-picking by multiple workers.

## 14. Secure MCP Tunnel

```mermaid
flowchart TD
    A["Nitin's ChatGPT — private plugin"] <--> B["OpenAI Secure MCP Tunnel — outbound private connection"]
    B <--> C["Official tunnel client on Hetzner"]
    C <--> D["Authenticated, restricted local CLI MCP server"]
    D --> E["Approved local harnesses and tools"]
```

Six reference tools: system_info, run_command (short authorised operation), start_job, job_status, list_jobs, cancel_job. Reuse the existing Mac implementation only after code review. The user reported a working Mac installation; not a test of the proposed Hetzner deployment. Adapt LaunchAgent to systemd, or use Docker with verified host/network boundary. Independent runtime credentials, private endpoints, non-root service, executable/argv and directory allowlists, bounded output, per-job permissions, process groups and deadlines. Never give the plugin root or Docker socket access. Secure transport does not make shell execution safe. Keep the tunnel separate from ClickUp; it is optional execution access, not mandatory work transport or a means of accessing arbitrary existing ordinary ChatGPT conversations. Coordinate interactive and ordinary dispatch to prevent duplicated work; use one authorised dispatcher at a time initially.

# Part V — All 25 crafts

| ID | Craft | Business trigger | Main input | Required output | Primary model / executor | Harness | Fallback | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | Room coordination | New event or ready work | Workboard and routing rules | Assignment or escalation | Neon | Antigravity | — | — |
| 02 | Campaign context | New campaign | Product, budget and targets | Verified brief | Astra 6.2 High | ChatGPT.com | — | — |
| 03 | Customer research | Brief available; knowledge gap | Brief and customer evidence | Customer insights | Astra 6.2 High | ChatGPT.com | — | — |
| 04 | Market research | Brief available; research needed | Product and market | Market findings | Astra 6.2 High | ChatGPT.com | — | — |
| 05 | Positioning | Research available | Customer and market insights | Value proposition | Astra 6.2 High | ChatGPT.com | — | — |
| 06 | Offer design | Proposition established | Pricing and commercial limits | Proposed offer | Astra 6.2 High | ChatGPT.com | — | — |
| 07 | Acquisition strategy | Relevant planning inputs available | Proposition, offer and objectives | Acquisition plan | Astra 6.2 High | ChatGPT.com | — | — |
| 08 | Conversion design | Customer journey needs design | Strategy and CRM context | Conversion plan | Astra 6.2 High | ChatGPT.com | — | — |
| 09 | Creative strategy | Acquisition plan approved | Audience, proposition and offer | Creative brief | Astra 6.2 High | ChatGPT.com | — | — |
| 10 | Copywriting | Creative brief accepted | Brief and brand guidelines | Finished copy | Astra 6.2 High | ChatGPT.com | — | — |
| 11 | Image generation | Image brief accepted | Brief and reference assets | Images | Astra 6.2 High | ChatGPT.com | — | Managed image generation; exact image model not specified. ChatGPT / Codex use their own image-generation capability. |
| 12 | Image variations | Base image accepted | Base image and format needs | Image variants | Astra 6.2 High | ChatGPT.com | — | Managed image generation; exact image model not specified. ChatGPT / Codex use their own image-generation capability. |
| 13 | Graphic layout | Required assets ready | Images, copy and brand | Finished layouts | Astra 6.2 High | ChatGPT.com | — | — |
| 14 | Video scripting | Video brief accepted | Proposition and video requirements | Script and shots | Opus 5.5 | Claude Code | — | — |
| 15 | Video generation | Script and shot plan accepted | Shot instructions and references | Video clips | Opus 5.5 | Claude Code | — | Higgsfield or Fal; use lower-cost video models. |
| 16 | Video editing | Required footage ready | Clips, footage and script | Finished video | Opus 5.5 | Claude Code | — | — |
| 17 | Technical production | Technical work approved | Page or integration specification | Working software | Neon | Antigravity | — | — |
| 18 | Distribution | Launch package authorised | Assets, targeting and budget | Deployment record | Muse-managed (unverified) | Muse | Astra 6.2 High / Codex | — |
| 19 | Customer conversion | Enquiry arrives | Customer opportunity and offer | Booking or recorded outcome | Human | — | — | GoHighLevel as proposed operating interface; human conversion. |
| 20 | Performance measurement | Scheduled review or data event | Ads, CRM and payment data | Reliable performance figures | Fable 5.2 | Claude Code | Gemini Neon / Antigravity | — |
| 21 | Performance diagnosis | Problem or review identified | Metrics and supporting evidence | Diagnostic report | Fable 5.2 | Claude Code | — | — |
| 22 | Intervention design | Diagnosis accepted | Findings and constraints | Proposed improvement | Fable 5.2 | Claude Code | — | — |
| 23 | Experiment evaluation | Measurement window ends | Baseline and test results | Evaluation report | Fable 5.2 | Claude Code | — | — |
| 24 | Knowledge curation | Validated finding available | Accepted evidence and results | Reusable knowledge | Astra 6.2 High | ChatGPT.com | — | — |
| 25 | Quality verification | Work product submitted | Output and acceptance criteria | Accept or return for correction | Neon | Antigravity | Astra 6.2 High / Codex | — |

13 primary Astra/ChatGPT.com work types; 4 Fable/Claude Code; 3 Opus/Claude Code; 3 Neon/Antigravity; 1 Muse; 1 human. These are work types, not active agents. The distribution, performance measurement and quality verification fallbacks are preserved from chapter 05.

Create a versioned instruction package per craft: SKILL.md (professional procedure), INPUTS.md (required evidence), OUTPUT.md (deliverable contract), ACCEPTANCE.md (review criteria), TOOLS.md (permissions and tool requirements), examples/ (good and bad approved examples). This is a proposed package convention, not an existing completed library. Quality must be evaluated on representative RoboThink work, not inferred from model reputation. Do not change selected profiles without agreement.

# Part VI — Example complete campaign

Fictional Christmas robotics camp example from chapter 01: 50 places, £200 per child, £1,000 proposed ad budget, eight-week window; £10,000 maximum gross bookings at full capacity before discounts/refunds/costs. Not actual RoboThink data.

```mermaid
flowchart TD
    O["Nitin — commercial objective and constraints"] --> R["Campaign context + customer / market research"]
    R --> S["Positioning, offer, acquisition and conversion design"]
    S --> C["Creative strategy — accepted brief"]
    C --> I["Images, copy and layouts — ChatGPT"]
    C --> V["Script, video generation, editing — Claude Code"]
    S --> L["Landing page and technical production — Antigravity"]
    I --> Q["Independent quality verification"]
    V --> Q
    L --> Q
    Q --> A["Scoped launch approval"]
    A --> M["Muse or verified approved fallback — distribution"]
    M --> G["GoHighLevel — enquiries"]
    G --> H["Human follow-up — paid bookings"]
    H --> P["Authoritative booking and payment records"]
    M --> E["Performance measurement — Fable"]
    P --> E
    E --> D["Diagnosis and intervention design"]
    D --> X["Authorise and implement improvement"]
    X --> F["Evaluate effect and retain knowledge"]
    F --> E
```

Parallel production is permitted when each specific prerequisite is accepted. Work, results and approvals recorded in ClickUp; accepted files in controlled storage. Performance measures include bookings, fill rate, enquiries, conversion, ad cost per booking, gross booking revenue and (when cost records exist) contribution. Separate paid bookings from enquiries and refunds, reconcile actual sources, and avoid treating attributed conversion as proof of causation. Example 100 enquiries, 10 paid bookings, £500 ad spend: 10% enquiry-to-booking conversion, £50 ad cost per booking, £2,000 gross booking revenue, 40 places remaining. These are illustrative only.

# Part VII — Full granular implementation plan

108 proposed tasks across eight dependency-ordered phases. No calendar promises, no completed installation claimed. Configure/test existing products first. Phases 3 and 4 can proceed in parallel after access/runtime prerequisites; the tunnel is not required for the basic ClickUp workflow. Muse and Hermes can be validated independently, and Instinct is not a gate for core acquisition. Authoring instructions can proceed alongside connection tests.

## Phase 1 — Establish ownership and physical runtime

| ID | Implementation task | Completion criterion |
| --- | --- | --- |
| 1.01 | Identify existing Hetzner VPS | Authorised SSH access established |
| 1.02 | Inspect OS and architecture | Compatible Linux distribution confirmed |
| 1.03 | Inspect CPU, RAM, disk, existing services | Available capacity and workloads recorded |
| 1.04 | Establish dedicated execution identity | Non-root RoboThink account with appropriate permissions |
| 1.05 | Establish workspace directories | Instructions, temporary jobs, logs and outputs separated |
| 1.06 | Configure secure remote administration | No public browser/debug or desktop port |
| 1.07 | Install or inspect supporting tools | Git, Node.js, Python, FFmpeg and dependencies available |
| 1.08 | Establish browser environment | Supported Chrome and persistent authorised session |
| 1.09 | Define restart behaviour | Required services restart safely |

**Phase exit:** A suitable authorised VPS without disruption of existing services.

## Phase 2 — Configure local harnesses

| ID | Implementation task | Completion criterion |
| --- | --- | --- |
| 2.01 | Install Antigravity | Supported remote execution works |
| 2.02 | Authenticate Antigravity | Account and Neon availability verified |
| 2.03 | Install Claude Code | CLI execution works |
| 2.04 | Authenticate Claude Code | Opus/Fable configurations verified or gaps recorded |
| 2.05 | Install Codex | CLI/App Server available |
| 2.06 | Authenticate Codex | Preferred model configuration verified |
| 2.07 | Install and configure Hermes | Independent service works |
| 2.08 | Configure Hermes inference provider | Sol or Neon tested |
| 2.09 | Authenticate ordinary ChatGPT.com | Approved browser profile, model and tools |
| 2.10 | Test Antigravity browser trigger | Harmless ordinary Chat session initiated through permitted operation |
| 2.11 | Test parallel browser and CLI work | Independent jobs complete without context mixing |
| 2.12 | Measure execution capacity | Initial concurrency based on actual resources and provider limits |

**Phase exit:** Each local harness independently executes a harmless task; physical browser placement proven.

## Phase 3 — Install Secure MCP Tunnel

| ID | Implementation task | Completion criterion |
| --- | --- | --- |
| 3.01 | Obtain existing local CLI MCP source | Reviewed reference implementation available |
| 3.02 | Adapt server for Linux | Six tools function |
| 3.03 | Restrict execution permissions | Approved executables, paths and job ownership enforced |
| 3.04 | Configure private MCP authentication | Unauthorised request rejected |
| 3.05 | Configure long-running jobs | IDs, status, output limits and cancellation |
| 3.06 | Create separate RoboThink tunnel | Correct Platform organisation and ChatGPT workspace |
| 3.07 | Create restricted runtime credential | Protected revocable tunnel-only permissions |
| 3.08 | Install official tunnel client | Version and host architecture verified |
| 3.09 | Configure persistent services | Client and server restart safely |
| 3.10 | Run tunnel diagnostics | Healthy private connectivity |
| 3.11 | Add private plugin to Nitin's ChatGPT | Six tools discovered |
| 3.12 | Test local harnesses through ChatGPT | Harmless execution and actual response |
| 3.13 | Test security and recovery | Forbidden commands rejected; no secrets disclosed; jobs reconciled |

**Phase exit:** Nitin's own ChatGPT initiates and observes authorised harmless local execution.

## Phase 4 — Configure ClickUp

| ID | Implementation task | Completion criterion |
| --- | --- | --- |
| 4.01 | Establish permanent Space | One room for all acquisition campaigns |
| 4.02 | Create three Lists | Campaigns, Common Workboard, Information & Decisions |
| 4.03 | Configure statuses | Waiting, Ready, Dispatched, In Progress, Review, Accepted, Blocked, Needs Attention |
| 4.04 | Create craft field | 25 craft IDs |
| 4.05 | Establish campaign relationships | Every work item references context |
| 4.06 | Configure execution references | Work revision and attempt identifiable |
| 4.07 | Define work-card template | Inputs, output, acceptance, authority |
| 4.08 | Define result format | Artifact links, attempt, evidence |
| 4.09 | Define dependencies | Accepted prerequisites govern downstream work |
| 4.10 | Define review procedure | Maker/checker separated |
| 4.11 | Define approval records | Action, approver, scope, budget, decision |
| 4.12 | Configure views | Campaign, craft, priority, harness, status |
| 4.13 | Configure Nitin overview | Objectives, progress, blocked work, decisions |
| 4.14 | Establish access permissions | Appropriate account scopes |
| 4.15 | Publish Room Operating Manual | Shared conventions accessible |

**Phase exit:** One understandable workboard across campaigns.

## Phase 5 — Connect harnesses and business systems

| ID | Implementation task | Completion criterion |
| --- | --- | --- |
| 5.01 | Connect ordinary ChatGPT to ClickUp | Task read and harmless write verified |
| 5.02 | Connect Antigravity to ClickUp | Official MCP read/write verified |
| 5.03 | Connect Claude Code to ClickUp | Official MCP read/write verified |
| 5.04 | Connect Codex to ClickUp | Remote MCP OAuth and calls verified |
| 5.05 | Connect Hermes to ClickUp | Supported MCP/API operations verified |
| 5.06 | Inspect Muse connectors and eligibility | Actual account capabilities established |
| 5.07 | Configure Muse direct ClickUp connector | Harmless read/write without another agent |
| 5.08 | Test Muse native scheduling | Assigned test work safely processed |
| 5.09 | Connect GitHub instruction access | Correct instruction revision retrieved |
| 5.10 | Establish controlled Drive storage | Authorised downstream artifact access |
| 5.11 | Connect GoHighLevel | Customer and opportunity access verified |
| 5.12 | Connect advertising data | Meta campaign/performance data retrievable |
| 5.13 | Identify booking/payment sources | Authoritative booking and revenue records |
| 5.14 | Connect managed image generation | Approved image output stored and referenced |
| 5.15 | Connect Higgsfield / Fal | Permitted models, generation costs and outputs verified |
| 5.16 | Validate technical production tools | Working test page/software delivered |
| 5.17 | Establish independent Hermes communication | WhatsApp path tested; not mandatory for other harnesses |

**Phase exit:** Direct authorised read/write proved for participating harnesses; unresolved paths explicit.

## Phase 6 — Develop craft packages and campaign blueprints

| ID | Implementation task | Completion criterion |
| --- | --- | --- |
| 6.01 | Create craft directory and index | 25 craft IDs map to versioned packages |
| 6.02 | Author craft purpose and procedure | Defined professional method for each craft |
| 6.03 | Define input contract | Required facts, references and missing-information behaviour |
| 6.04 | Define output contract | Required deliverable and evidence |
| 6.05 | Define acceptance rubric | Objective and judgement-based checks separated |
| 6.06 | Define permitted tools and authority | No hidden spend/publish permission |
| 6.07 | Curate representative examples | Approved real examples or clearly labelled synthetic examples |
| 6.08 | Run craft-specific evaluations | Primary configuration tested on representative jobs; failures logged |
| 6.09 | Test fallback profiles | Distribution, measurement and verification fallback tested before use |
| 6.10 | Create campaign blueprints | Holiday camps, weekly classes, birthday parties; reuse accepted artifacts |
| 6.11 | Define campaign facts and metrics | Capacity, dates, offer, budget, target, booked/paid/refunded definitions |
| 6.12 | Define improvement triggers | Measurement window, thresholds, escalation and evidence rules |

**Phase exit:** Reusable professional instructions and quality checks for all 25 crafts; no untested craft activated for production.

## Phase 7 — Prove the complete workflow and automation

| ID | Implementation task | Completion criterion |
| --- | --- | --- |
| 7.01 | Run manual ordinary ChatGPT research task | Task, instruction and context retrieved; report submitted |
| 7.02 | Run independent review | Criteria findings and accepted exact artifact version recorded |
| 7.03 | Run dependent Claude Code task | Reads exact accepted input and submits draft |
| 7.04 | Test Antigravity technical production | Draft/test deliverable verified |
| 7.05 | Test image/video output handoffs | Actual artifacts open for authorised reviewer |
| 7.06 | Test missing information | Blocked work waits for authorised answer |
| 7.07 | Test rejected output | Correction recorded and resubmitted |
| 7.08 | Test stale and duplicate work | Old attempt cannot replace accepted work under tested conventions; duplicate launch prevented with single dispatcher |
| 7.09 | Test approval and denial | Unauthorised spend/publication does not occur |
| 7.10 | Test failed launch, timeout, offline and reboot | Needs Attention and reconciliation exercised |
| 7.11 | Configure native ClickUp automations | Template, review routing, blocked/overdue notifications; no premature release |
| 7.12 | Configure Antigravity coordinator instruction | Reads eligible work; checks accepted inputs, selects configured harness; records attempt |
| 7.13 | Test native recurring dispatch | Model/permissions, no overlapping cycles, empty queue exits, resource limits measured |
| 7.14 | Test interactive tunnel dispatch | Same workboard conventions; one active dispatcher at a time |
| 7.15 | Validate Muse and Hermes independently | Direct connector or approved fallback; communication not prerequisite for other harnesses |
| 7.16 | Run complete synthetic campaign | Research, production, draft distribution, simulated conversion, measurement, diagnosis, evaluation recorded |

**Phase exit:** Observed cross-harness draft-to-accepted-output workflow, controlled dispatch and recovery.

## Phase 8 — Controlled business rollout and ongoing operations

| ID | Implementation task | Completion criterion |
| --- | --- | --- |
| 8.01 | Select real initial campaign(s) | Nitin approves objectives, constraints, assets and data access |
| 8.02 | Run acquisition blueprint | Reuse valid work; create missing work cards |
| 8.03 | Review actual creative and conversion mechanism | Accepted deliverables and factual accuracy |
| 8.04 | Approve scoped launch | Authorised target, budget, assets and action version |
| 8.05 | Deploy through verified distribution path | Native confirmations and evidence; no blind retries |
| 8.06 | Operate human conversion | GHL follow-up, booked/paid/refunded outcomes recorded |
| 8.07 | Measure performance | Reconciled ads, enquiries, payments and capacity |
| 8.08 | Diagnose and approve interventions | Evidence and scoped business authority |
| 8.09 | Implement and evaluate changes | Compare appropriate baseline and outcomes; avoid causal overclaim |
| 8.10 | Run multiple campaigns | Shared workboard supports simultaneous commercial objectives |
| 8.11 | Establish daily review and exception handling | Nitin sees priorities, metrics, blockers, decisions |
| 8.12 | Review costs and quality | Model/harness cost, elapsed time, reliability, acceptance rate and commercial outcomes |
| 8.13 | Retain learning and close campaign | Reusable findings, final outcomes, remaining obligations |
| 8.14 | Revisit infrastructure only on evidence | Add smallest software component for a demonstrated operational gap |

**Phase exit:** Real campaigns operated with authorised actions, human visibility and measured improvement.


# Part VIII — Acceptance, decisions and next step

## Completion gates

- Runtime: actual host and browser operation, restart and bounded concurrency observed.
- Access: each active harness has read/write proof within its authorised scope. Tunnel six-tool tests, independent runtime credentials and security checks passed.
- Work: actual submitted artifacts, independent acceptance, downstream exact-version retrieval, missing-information and failure scenarios demonstrated. Use single dispatch ownership initially; do not claim atomicity with ClickUp alone.
- Commercial: explicit launch approvals, correct platform records, reliable paid-booking evidence, human conversion, measured intervention and multiple-campaign operation.
- Operations: Nitin sees progress, performance, exceptions and decisions without opening every agent conversation. Monitor costs, latency, reliability, quality and real business outcomes.

## Current status

Selected architecture: ClickUp at centre, seven unique harnesses, 25 crafts, human conversion, no ChatGPT Work, independent harnesses, Instinct deferred, existing Hetzner first choice, separate Secure MCP Tunnel for Nitin. All existing model selections retained. Proposed implementation details (ClickUp field/status design, package layout, schedule cadence, permissions, test order) require confirmation during implementation. No production spend/publish authority presumed.

Verified in prior investigation: 22/22 checks in the limited in-memory reference model (chapter 15); this is not live concurrency, persistence, permission or integration proof. User reports existing Mac tunnel succeeded. Official documentation supports candidate interfaces but does not prove target-account availability. Actual VPS specifications/access, original MCP source, Nitin's organisation/workspace association, provider credentials and account scopes, ClickUp read/write access, exact model availability, remote browser operation, native scheduler compatibility, Muse UK availability and direct connector, authoritative booking/payment sources, and real craft examples remain open. No host changes, live integrations, purchase, token creation, or campaigns launched by this consolidation.

## First practical action

Inspect the existing VPS with authorised read-only access and obtain a reviewable copy of the existing six-tool local MCP server. Then configure the execution environment and ClickUp, rather than start by writing a new orchestration system. Run a complete draft-only ordinary ChatGPT → accepted result → Claude Code → independent review cycle. Add automation and privileged actions only after evidence. Instinct can be resolved independently later.

## Supporting source chapters

- [Original room design](01-customer-acquisition-room.md), [implementation thinking](02-implementation-plan.md), [executive architecture](03-donna-chief-of-staff.md)
- [Final model/craft register](05-final-execution-assignments.md), [craft trigger/input/output](06-craft-trigger-input-output.md)
- [No ChatGPT Work](09-no-chatgpt-work.md), [browser dispatch decision](11-antigravity-browser-dispatch-decision.md), [unique harness register](13-unique-harness-register.md)
- [Communication semantics and synthetic tests](15-room-communication-contract.md), [complexity checkpoint](17-complexity-checkpoint.md), [ClickUp-centred implementation](18-clickup-centred-implementation.md)
- [Instinct no MCP](20-instinct-no-mcp.md), [avoid mandatory Hermes](21-instinct-native-connectors.md), [Muse integration](22-muse-native-connectors.md)
- [Hetzner runtime](24-hetzner-runtime.md), [Secure MCP Tunnel](25-secure-mcp-tunnel.md)

Provider links and setup examples are in the cited chapters; for live installation consult [ClickUp MCP docs](https://developer.clickup.com/docs/connect-an-ai-assistant-to-clickups-mcp-server), [Antigravity SSH](https://antigravity.google/docs/ssh/), [official OpenAI tunnel-client](https://github.com/openai/tunnel-client) and [Secure MCP Tunnel docs](https://developers.openai.com/api/docs/guides/secure-mcp-tunnels) for current versions and authentication. This synthesis does not claim fresh provider verification beyond the prior documented investigations.

[Reading guide](README.md)
