# Physical execution environment — one dedicated workstation

*5 December 2026 · Runtime placement investigation.*

> **User:** Okay, let's do this. Ignore Instinct for now. I'll figure out how to get Instinct to talk to the coordinator. Now, what we need to decide is the runtime environment, the physical place where some of the harnesses will run.

**Scope decision:** Defer Instinct connectivity to the user. Do not make Hermes a dependency for Instinct. Muse remains a managed harness with a candidate direct ClickUp connector. ClickUp remains the common workboard. ChatGPT Work is excluded.

**Recommendation:** Start with one dedicated, always-on Apple Silicon Mac as the physical execution workstation. Use existing hardware for validation before purchasing a dedicated machine. No new cloud control server, custom gateway, database or worker fleet is required for this topology.

## 1. Runtime placement

| Harness | Local runtime | Model inference |
|---|---|---|
| Antigravity | Desktop application / CLI | Google cloud |
| ChatGPT.com | Signed-in ordinary browser session | OpenAI cloud |
| Claude Code | CLI | Anthropic cloud |
| Codex | CLI / App Server | OpenAI cloud |
| Hermes | Independent background process | Selected model provider |
| Muse | Provider-managed environment | Meta cloud |
| Instinct | Provider-managed environment | Deferred |

Antigravity, Claude Code, Codex and Hermes document macOS support. Linux is another supported installation environment, but Antigravity browser availability differs by account and surface. An ordinary headless Linux server or SSH workspace cannot be assumed equivalent to an authenticated local desktop browser.

## 2. Physical architecture

```mermaid
flowchart TD
    subgraph A["Dedicated Mac — persistent execution environment"]
      N["Antigravity — Neon — coordinator / native scheduling"]
      N --> B["Ordinary ChatGPT.com — browser sessions"]
      N --> C["Claude Code — CLI"]
      N --> D["Codex — CLI / App Server"]
      H["Hermes — independent background service"]
    end
    N <--> W["ClickUp — shared workboard"]
    B <--> W
    C <--> W
    D <--> W
    H <--> W
    M["Muse — provider-hosted"] <-.-> W
    W --- S["GitHub / Google Drive / GoHighLevel"]
    C --- V["Higgsfield / Fal"]
```

The Mac hosts the clients and local tool execution, not the large inference models. Work and accepted results remain in ClickUp and controlled external storage. If the Mac is unavailable, pending work remains in ClickUp; active jobs and uncertain external effects still need reconciliation. Hermes is independently hosted on the same machine initially, not an obligatory transport for any other harness. Muse's direct ClickUp connection is a candidate, not a tested link.

## 3. Compare physical placement options

| Option | Assessment |
|---|---|
| Existing personal computer | Best for early testing; sleep, travel and daily use interrupt autonomous dispatch |
| Dedicated physical Mac | Recommended initial deployment; persistent graphical desktop and local CLI clients, no extra orchestration service |
| Cloud Linux VM with graphical desktop | Candidate if exact browser features, account permissions and GUI persistence are verified |
| Hosted Mac | Candidate if office hosting is unsuitable; verify console access, persistent desktop, costs and authentication |
| Headless VPS | Suitable for CLI processes or Hermes separately, not a verified replacement for the browser execution workstation |

No need to split the four local harnesses across machines before a real resource or uptime limitation is observed. A split can be introduced later without changing the ClickUp work-card contract.

## 4. Proposed starting configuration

A Mac mini-class Apple Silicon computer with at least 24 GB unified memory and 512 GB SSD is a reasonable initial planning configuration for a small number of concurrent browser and CLI jobs, not a measured capacity guarantee. Prefer 32 GB or more if concurrent browser work or local editing needs it. Start with two or three simultaneous jobs as a conservative test, then measure actual memory, CPU, storage, provider limits and job duration before deciding whether to increase capacity. Local video processing can have larger storage and CPU/GPU requirements; assess it separately. No dedicated inference GPU is needed for the chosen cloud-hosted models.

The workstation should have a dedicated business OS account and browser profile, persistent authorised sessions, remote administrative access through a secured private connection, adequate cooling, power and network continuity. Use OS-supported sleep settings and service startup; preserve encryption, screen lock and provider approval controls. Do not assume a reboot, logout or locked screen permits unattended graphical browser operations. Test those conditions and document recovery. Avoid broad credential sharing and keep personal data off the machine. Hermes documents macOS launchd and Linux systemd gateway services. The gateway in Hermes is its own messaging process, not the deferred RoboThink Room Gateway.

## 5. Native scheduling and actual trigger

Antigravity's documented /automation feature starts fresh recurring agent runs with scoped permissions; its model tiers are Flash Lite, Flash and Pro, so automatic invocation of the selected Neon configuration is unverified. A signed-in browser does not establish support for unattended operation in that account. Test the chosen account, local browser integration, supported permissions, session persistence and model availability; honour provider restrictions and interactive confirmations. Do not change the preferred harnesses or models to make a test pass.

## 6. Acceptance test before hardware purchase or production reliance

Use one existing Mac. Install or inspect the selected local clients and configure the official ClickUp connector where supported. Read a synthetic work card in Antigravity, submit a draft from ordinary ChatGPT, accept it independently and retrieve the accepted result from Claude Code. Confirm Codex read/write separately and Hermes independent messaging if needed. Test two concurrent harmless tasks, native coordinator scheduling, an offline/restart event and a blocked confirmation. Verify that no duplicate work is launched and no privileged action is attempted. Muse is tested independently through its own supported connector and trigger.

**Proposed decision:** One dedicated execution workstation, with ClickUp at the centre and the providers supplying model inference. No extra cloud control infrastructure initially. Instinct deferred as requested.

No hardware purchased, runtime configured, benchmark run, or account-level integration tested. Hardware sizing and the dedicated Mac preference are recommendations, not user-approved purchases or verified performance specifications. The location and hosting choice remain open.

## Sources

- [Google Antigravity download](https://www.antigravity.google/download)
- [Antigravity browser availability](https://antigravity.google/docs/browser)
- [Antigravity SSH environments](https://antigravity.google/docs/ssh)
- [Antigravity automation](https://antigravity.google/docs/commands/automation/)
- [Claude Code system requirements](https://code.claude.com/docs/en/setup)
- [Codex CLI](https://learn.chatgpt.com/docs/cli)
- [Hermes installation](https://hermes-agent.nousresearch.com/docs/getting-started/installation)
- [Hermes messaging gateway services](https://hermes-agent.nousresearch.com/docs/user-guide/messaging)

[Previous chapter](22-muse-native-connectors.md) · [Reading guide](README.md)
