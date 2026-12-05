# Implementation backlog

Companion to [chapter 26](../26-end-to-end-blueprint.md). All tasks are proposed, not completed. Use a separate implementation List or workboard while configuring the business room.

## Phase 1 — Establish ownership and physical runtime

- [ ] 1.01 — Identify existing Hetzner VPS. Acceptance: Authorised SSH access established.
- [ ] 1.02 — Inspect OS and architecture. Acceptance: Compatible Linux distribution confirmed.
- [ ] 1.03 — Inspect CPU, RAM, disk, existing services. Acceptance: Available capacity and workloads recorded.
- [ ] 1.04 — Establish dedicated execution identity. Acceptance: Non-root RoboThink account with appropriate permissions.
- [ ] 1.05 — Establish workspace directories. Acceptance: Instructions, temporary jobs, logs and outputs separated.
- [ ] 1.06 — Configure secure remote administration. Acceptance: No public browser/debug or desktop port.
- [ ] 1.07 — Install or inspect supporting tools. Acceptance: Git, Node.js, Python, FFmpeg and dependencies available.
- [ ] 1.08 — Establish browser environment. Acceptance: Supported Chrome and persistent authorised session.
- [ ] 1.09 — Define restart behaviour. Acceptance: Required services restart safely.

Exit: A suitable authorised VPS without disruption of existing services.

## Phase 2 — Configure local harnesses

- [ ] 2.01 — Install Antigravity. Acceptance: Supported remote execution works.
- [ ] 2.02 — Authenticate Antigravity. Acceptance: Account and Neon availability verified.
- [ ] 2.03 — Install Claude Code. Acceptance: CLI execution works.
- [ ] 2.04 — Authenticate Claude Code. Acceptance: Opus/Fable configurations verified or gaps recorded.
- [ ] 2.05 — Install Codex. Acceptance: CLI/App Server available.
- [ ] 2.06 — Authenticate Codex. Acceptance: Preferred model configuration verified.
- [ ] 2.07 — Install and configure Hermes. Acceptance: Independent service works.
- [ ] 2.08 — Configure Hermes inference provider. Acceptance: Sol or Neon tested.
- [ ] 2.09 — Authenticate ordinary ChatGPT.com. Acceptance: Approved browser profile, model and tools.
- [ ] 2.10 — Test Antigravity browser trigger. Acceptance: Harmless ordinary Chat session initiated through permitted operation.
- [ ] 2.11 — Test parallel browser and CLI work. Acceptance: Independent jobs complete without context mixing.
- [ ] 2.12 — Measure execution capacity. Acceptance: Initial concurrency based on actual resources and provider limits.

Exit: Each local harness independently executes a harmless task; physical browser placement proven.

## Phase 3 — Install Secure MCP Tunnel

- [ ] 3.01 — Obtain existing local CLI MCP source. Acceptance: Reviewed reference implementation available.
- [ ] 3.02 — Adapt server for Linux. Acceptance: Six tools function.
- [ ] 3.03 — Restrict execution permissions. Acceptance: Approved executables, paths and job ownership enforced.
- [ ] 3.04 — Configure private MCP authentication. Acceptance: Unauthorised request rejected.
- [ ] 3.05 — Configure long-running jobs. Acceptance: IDs, status, output limits and cancellation.
- [ ] 3.06 — Create separate RoboThink tunnel. Acceptance: Correct Platform organisation and ChatGPT workspace.
- [ ] 3.07 — Create restricted runtime credential. Acceptance: Protected revocable tunnel-only permissions.
- [ ] 3.08 — Install official tunnel client. Acceptance: Version and host architecture verified.
- [ ] 3.09 — Configure persistent services. Acceptance: Client and server restart safely.
- [ ] 3.10 — Run tunnel diagnostics. Acceptance: Healthy private connectivity.
- [ ] 3.11 — Add private plugin to Nitin's ChatGPT. Acceptance: Six tools discovered.
- [ ] 3.12 — Test local harnesses through ChatGPT. Acceptance: Harmless execution and actual response.
- [ ] 3.13 — Test security and recovery. Acceptance: Forbidden commands rejected; no secrets disclosed; jobs reconciled.

Exit: Nitin's own ChatGPT initiates and observes authorised harmless local execution.

## Phase 4 — Configure ClickUp

- [ ] 4.01 — Establish permanent Space. Acceptance: One room for all acquisition campaigns.
- [ ] 4.02 — Create three Lists. Acceptance: Campaigns, Common Workboard, Information & Decisions.
- [ ] 4.03 — Configure statuses. Acceptance: Waiting, Ready, Dispatched, In Progress, Review, Accepted, Blocked, Needs Attention.
- [ ] 4.04 — Create craft field. Acceptance: 25 craft IDs.
- [ ] 4.05 — Establish campaign relationships. Acceptance: Every work item references context.
- [ ] 4.06 — Configure execution references. Acceptance: Work revision and attempt identifiable.
- [ ] 4.07 — Define work-card template. Acceptance: Inputs, output, acceptance, authority.
- [ ] 4.08 — Define result format. Acceptance: Artifact links, attempt, evidence.
- [ ] 4.09 — Define dependencies. Acceptance: Accepted prerequisites govern downstream work.
- [ ] 4.10 — Define review procedure. Acceptance: Maker/checker separated.
- [ ] 4.11 — Define approval records. Acceptance: Action, approver, scope, budget, decision.
- [ ] 4.12 — Configure views. Acceptance: Campaign, craft, priority, harness, status.
- [ ] 4.13 — Configure Nitin overview. Acceptance: Objectives, progress, blocked work, decisions.
- [ ] 4.14 — Establish access permissions. Acceptance: Appropriate account scopes.
- [ ] 4.15 — Publish Room Operating Manual. Acceptance: Shared conventions accessible.

Exit: One understandable workboard across campaigns.

## Phase 5 — Connect harnesses and business systems

- [ ] 5.01 — Connect ordinary ChatGPT to ClickUp. Acceptance: Task read and harmless write verified.
- [ ] 5.02 — Connect Antigravity to ClickUp. Acceptance: Official MCP read/write verified.
- [ ] 5.03 — Connect Claude Code to ClickUp. Acceptance: Official MCP read/write verified.
- [ ] 5.04 — Connect Codex to ClickUp. Acceptance: Remote MCP OAuth and calls verified.
- [ ] 5.05 — Connect Hermes to ClickUp. Acceptance: Supported MCP/API operations verified.
- [ ] 5.06 — Inspect Muse connectors and eligibility. Acceptance: Actual account capabilities established.
- [ ] 5.07 — Configure Muse direct ClickUp connector. Acceptance: Harmless read/write without another agent.
- [ ] 5.08 — Test Muse native scheduling. Acceptance: Assigned test work safely processed.
- [ ] 5.09 — Connect GitHub instruction access. Acceptance: Correct instruction revision retrieved.
- [ ] 5.10 — Establish controlled Drive storage. Acceptance: Authorised downstream artifact access.
- [ ] 5.11 — Connect GoHighLevel. Acceptance: Customer and opportunity access verified.
- [ ] 5.12 — Connect advertising data. Acceptance: Meta campaign/performance data retrievable.
- [ ] 5.13 — Identify booking/payment sources. Acceptance: Authoritative booking and revenue records.
- [ ] 5.14 — Connect managed image generation. Acceptance: Approved image output stored and referenced.
- [ ] 5.15 — Connect Higgsfield / Fal. Acceptance: Permitted models, generation costs and outputs verified.
- [ ] 5.16 — Validate technical production tools. Acceptance: Working test page/software delivered.
- [ ] 5.17 — Establish independent Hermes communication. Acceptance: WhatsApp path tested; not mandatory for other harnesses.

Exit: Direct authorised read/write proved for participating harnesses; unresolved paths explicit.

## Phase 6 — Develop craft packages and campaign blueprints

- [ ] 6.01 — Create craft directory and index. Acceptance: 25 craft IDs map to versioned packages.
- [ ] 6.02 — Author craft purpose and procedure. Acceptance: Defined professional method for each craft.
- [ ] 6.03 — Define input contract. Acceptance: Required facts, references and missing-information behaviour.
- [ ] 6.04 — Define output contract. Acceptance: Required deliverable and evidence.
- [ ] 6.05 — Define acceptance rubric. Acceptance: Objective and judgement-based checks separated.
- [ ] 6.06 — Define permitted tools and authority. Acceptance: No hidden spend/publish permission.
- [ ] 6.07 — Curate representative examples. Acceptance: Approved real examples or clearly labelled synthetic examples.
- [ ] 6.08 — Run craft-specific evaluations. Acceptance: Primary configuration tested on representative jobs; failures logged.
- [ ] 6.09 — Test fallback profiles. Acceptance: Distribution, measurement and verification fallback tested before use.
- [ ] 6.10 — Create campaign blueprints. Acceptance: Holiday camps, weekly classes, birthday parties; reuse accepted artifacts.
- [ ] 6.11 — Define campaign facts and metrics. Acceptance: Capacity, dates, offer, budget, target, booked/paid/refunded definitions.
- [ ] 6.12 — Define improvement triggers. Acceptance: Measurement window, thresholds, escalation and evidence rules.

Exit: Reusable professional instructions and quality checks for all 25 crafts; no untested craft activated for production.

## Phase 7 — Prove the complete workflow and automation

- [ ] 7.01 — Run manual ordinary ChatGPT research task. Acceptance: Task, instruction and context retrieved; report submitted.
- [ ] 7.02 — Run independent review. Acceptance: Criteria findings and accepted exact artifact version recorded.
- [ ] 7.03 — Run dependent Claude Code task. Acceptance: Reads exact accepted input and submits draft.
- [ ] 7.04 — Test Antigravity technical production. Acceptance: Draft/test deliverable verified.
- [ ] 7.05 — Test image/video output handoffs. Acceptance: Actual artifacts open for authorised reviewer.
- [ ] 7.06 — Test missing information. Acceptance: Blocked work waits for authorised answer.
- [ ] 7.07 — Test rejected output. Acceptance: Correction recorded and resubmitted.
- [ ] 7.08 — Test stale and duplicate work. Acceptance: Old attempt cannot replace accepted work under tested conventions; duplicate launch prevented with single dispatcher.
- [ ] 7.09 — Test approval and denial. Acceptance: Unauthorised spend/publication does not occur.
- [ ] 7.10 — Test failed launch, timeout, offline and reboot. Acceptance: Needs Attention and reconciliation exercised.
- [ ] 7.11 — Configure native ClickUp automations. Acceptance: Template, review routing, blocked/overdue notifications; no premature release.
- [ ] 7.12 — Configure Antigravity coordinator instruction. Acceptance: Reads eligible work; checks accepted inputs, selects configured harness; records attempt.
- [ ] 7.13 — Test native recurring dispatch. Acceptance: Model/permissions, no overlapping cycles, empty queue exits, resource limits measured.
- [ ] 7.14 — Test interactive tunnel dispatch. Acceptance: Same workboard conventions; one active dispatcher at a time.
- [ ] 7.15 — Validate Muse and Hermes independently. Acceptance: Direct connector or approved fallback; communication not prerequisite for other harnesses.
- [ ] 7.16 — Run complete synthetic campaign. Acceptance: Research, production, draft distribution, simulated conversion, measurement, diagnosis, evaluation recorded.

Exit: Observed cross-harness draft-to-accepted-output workflow, controlled dispatch and recovery.

## Phase 8 — Controlled business rollout and ongoing operations

- [ ] 8.01 — Select real initial campaign(s). Acceptance: Nitin approves objectives, constraints, assets and data access.
- [ ] 8.02 — Run acquisition blueprint. Acceptance: Reuse valid work; create missing work cards.
- [ ] 8.03 — Review actual creative and conversion mechanism. Acceptance: Accepted deliverables and factual accuracy.
- [ ] 8.04 — Approve scoped launch. Acceptance: Authorised target, budget, assets and action version.
- [ ] 8.05 — Deploy through verified distribution path. Acceptance: Native confirmations and evidence; no blind retries.
- [ ] 8.06 — Operate human conversion. Acceptance: GHL follow-up, booked/paid/refunded outcomes recorded.
- [ ] 8.07 — Measure performance. Acceptance: Reconciled ads, enquiries, payments and capacity.
- [ ] 8.08 — Diagnose and approve interventions. Acceptance: Evidence and scoped business authority.
- [ ] 8.09 — Implement and evaluate changes. Acceptance: Compare appropriate baseline and outcomes; avoid causal overclaim.
- [ ] 8.10 — Run multiple campaigns. Acceptance: Shared workboard supports simultaneous commercial objectives.
- [ ] 8.11 — Establish daily review and exception handling. Acceptance: Nitin sees priorities, metrics, blockers, decisions.
- [ ] 8.12 — Review costs and quality. Acceptance: Model/harness cost, elapsed time, reliability, acceptance rate and commercial outcomes.
- [ ] 8.13 — Retain learning and close campaign. Acceptance: Reusable findings, final outcomes, remaining obligations.
- [ ] 8.14 — Revisit infrastructure only on evidence. Acceptance: Add smallest software component for a demonstrated operational gap.

Exit: Real campaigns operated with authorised actions, human visibility and measured improvement.
