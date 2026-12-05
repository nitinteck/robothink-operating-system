# RoboThink UK — Customer Acquisition Room

This is a reading sequence, not an enterprise specification. It preserves the three selected responses from the original discussion, in their original order. Start with chapter 1. The illustrations are static recreations of the conversation visuals; the pasted Markdown did not contain the original SVGs or interactive controls. The wording in the three chapters is the supplied text, with image links added. Model names and capabilities are historical proposals from the discussion, not a new verification or final assignment. Later conclusions in chapter 3 extend the plan in chapters 1 and 2.

## Current execution constraint

**Do not use ChatGPT Work.** The user's ChatGPT.com assignments refer to ordinary Chat, not Work. Earlier proposals involving Work are historical and superseded by [chapter 09](09-no-chatgpt-work.md).

## Current consolidated blueprint

**Start here:** [End-to-end Customer Acquisition Operating System and implementation blueprint](26-end-to-end-blueprint.md). This supersedes earlier implementation proposals where they conflict with the latest ClickUp-centred, Hetzner-first, Secure MCP Tunnel design. Historical chapters remain intact. Instinct is deferred; ChatGPT Work is excluded.

## Read in this order

1. [Customer Acquisition Room](01-customer-acquisition-room.md) — Understand the room, the common workboard, the crafts, models and harnesses.
2. [Implementation plan](02-implementation-plan.md) — See how the room can be built and how model and harness combinations can be tested.
3. [Donna, Chief of Staff and revised architecture](03-donna-chief-of-staff.md) — Separate personal assistance, executive support, communication and operational work.

4. [Google Sheet assignment readback](04-sheet-assignment-readback.md) — Read the 25 assignments as originally entered and the outstanding decisions at that point.
5. [Final execution assignments and revised executive architecture](05-final-execution-assignments.md) — Read the user's corrections, the updated diagrams and the consolidated current register.

6. [How work physically moves through the room](06-craft-trigger-input-output.md) — Understand the trigger, input and output for each craft, harness adapters and the first integration tests.

7. [Can we talk to an existing ChatGPT session through an API?](07-chatgpt-session-api.md) — Distinguish ordinary chats, Workspace Agent conversations and separate API conversation state.

8. [ChatGPT desktop app — Chat, Work and Codex](08-chatgpt-desktop-work-codex.md) — Compare event-triggered Work with direct Codex session control.

9. [Execution rule — Do not use ChatGPT Work](09-no-chatgpt-work.md) — Record the user's explicit exclusion of Work and its implications for harness selection.

10. [Ordinary ChatGPT — separate the trigger from the work](10-chatgpt-browser-dispatch.md) — Record the browser dispatch proposal, direct result submission, execution-state model and validation boundaries.

11. [Decision — Antigravity as the ordinary ChatGPT browser dispatcher](11-antigravity-browser-dispatch-decision.md) — Record the user's selected launch route and the remaining end-to-end test.

12. [Clarification — ChatGPT.com in the browser is the craft harness](12-browser-harness-clarification.md) — Separate the coordinator harness, launch capability and specialist harness.

13. [Final unique list of harnesses](13-unique-harness-register.md) — Consolidated seven-harness register with models, tools and trigger mechanisms.

14. [Model, harness and inter-harness communication](14-harness-communication.md) — Separate inference from dispatch and result exchange; propose a common room interface and communication primitives.

15. [Room Communication Contract — Investigation 1](15-room-communication-contract.md) — Define work, execution, authority and the common interface; includes executable synthetic checks and their results.

16. [Room Gateway — Physical runtime and deployment boundary](16-room-gateway-runtime.md) — Establish where the gateway and execution environments run before designing infrastructure and data models.

17. [Complexity checkpoint — Existing systems before new infrastructure](17-complexity-checkpoint.md) — Reconsider whether the gateway is necessary; recommend a ClickUp-first design and defer custom infrastructure until an observed limitation warrants it.

18. [ClickUp-centred implementation](18-clickup-centred-implementation.md) — Investigate native MCP, workboard conventions, automations and Antigravity scheduling before building infrastructure.

19. [Instinct and Muse — connector and trigger investigation](19-instinct-muse-integration.md) — Investigate existing connectors, custom integrations, messaging and Muse email/scheduled triggers, with explicit validation gaps.

20. [Instinct — no MCP infrastructure](20-instinct-no-mcp.md) — Record direct product confirmation and investigate an existing Hermes communication bridge instead of custom MCP.

21. [Instinct native connectors — avoid a Hermes dependency](21-instinct-native-connectors.md) — Connector inventory, native Slack integration candidate and low-complexity alternatives.

22. [Muse — native connectors and direct ClickUp integration](22-muse-native-connectors.md) — Inventory native business integrations, direct custom connector candidate and independent triggering options.

23. [Physical execution environment — one dedicated workstation](23-physical-execution-environment.md) — Defer Instinct, compare runtime placement and recommend a single Mac with ClickUp as the persistent centre.

24. [Runtime candidate — existing Hetzner VPS](24-hetzner-runtime.md) — Evaluate existing Linux infrastructure before buying a dedicated workstation.

25. [Secure MCP Tunnel — direct access from Nitin's ChatGPT to Hetzner](25-secure-mcp-tunnel.md) — Adopt the user's existing tunnel pattern as a separate private execution access path; includes Linux installation and acceptance plan.

26. [End-to-end Customer Acquisition Operating System and implementation blueprint](26-end-to-end-blueprint.md) — Full consolidated architecture, 25 crafts, seven harnesses, communication, campaign example and granular implementation backlog.

[Original three turns, unchanged](original-turns.md) · [Original first-turn share link](https://chatgpt.com/s/t_6b1235c39cf88191a5aa2d980c142dfb) · [Model and harness assignment sheet](https://docs.google.com/spreadsheets/d/1x7zHvwzMra4_QY6l713mgcxnve9J_zY87mx61pJk5rw/edit)

Interactive workboards, checklists and scenario selectors are represented as static examples. The supplied image-reference links are retained as links; their availability is not guaranteed. No original third-party imagery was downloaded or replaced.

## Conversation record policy

On 4 December 2026, the user requested: “update on github first. i want you to recoed each turn on github”. Record subsequent substantive RoboThink design turns in order, preserving the user's decisions and the assistant's explanations, with static versions of any visuals. Append new chapters rather than rewriting previous conclusions. Update this reading guide and verify each commit before moving to the next design task. This repository is public: do not include credentials, private customer data or unrelated personal context. This is a working practice for subsequent conversations, not an unattended synchronization service.
