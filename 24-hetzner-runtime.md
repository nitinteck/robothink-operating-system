# Runtime candidate — existing Hetzner VPS

*5 December 2026 · User-supplied existing infrastructure; deployment proposal.*

> **User:** There is a Hetzner VPS.

Use the existing Hetzner VPS as the first-choice candidate for physical execution before purchasing a Mac. This revises the recommendation in chapter 23, subject to actual host and browser validation. No host configuration has been inspected.

## Proposed placement

| Harness | Runtime |
|---|---|
| Antigravity / Neon | Hetzner Linux VPS |
| ChatGPT.com ordinary Chat | Browser on Hetzner VPS |
| Claude Code | Hetzner VPS |
| Codex | Hetzner VPS |
| Hermes | Independent persistent process on Hetzner |
| Muse | Provider-managed cloud |
| Instinct | Provider-managed cloud; integration deferred |

```mermaid
flowchart TD
    subgraph H["Existing Hetzner VPS"]
      A["Antigravity / Neon — coordinator"]
      A --> B["Chrome — ordinary ChatGPT.com"]
      A --> C["Claude Code"]
      A --> D["Codex"]
      E["Hermes — independent service"]
    end
    A <--> W["ClickUp — common workboard"]
    B <--> W
    C <--> W
    D <--> W
    E <--> W
    M["Muse — provider cloud"] <-.-> W
    W --- S["GitHub / Drive / GoHighLevel / generation services"]
```

## Important verified distinction

Google's Antigravity SSH documentation confirms that agents and terminal tools can run on a supported remote Linux host and continue running after the local app window closes or laptop sleeps. SSH windows lack the built-in side-panel browser; the browser command instead connects to Chrome on the remote host. The separate Antigravity desktop application supports Linux and its built-in browser has account- and version-specific availability. Google Chrome remote attachment requires supported browser setup and explicit user consent when requested. The VPS must not expose browser debugging or remote desktop interfaces publicly. Do not bypass consent or provider controls.

First evaluate the actual VPS OS, architecture, RAM, vCPU, free disk, existing workloads and whether a persistent graphical browser environment is supported. A Linux desktop session on the VPS is a candidate if needed; SSH alone is not proof of persistent authenticated GUI capability. Use secure private remote administration.

| Validation | What must be established |
|---|---|
| Host capacity | OS, architecture, resources, spare capacity and existing service isolation |
| Antigravity | Remote execution, preferred Neon access, native scheduling and restart behaviour |
| Browser | Supported remote browser on same host, ordinary ChatGPT login and permitted interaction |
| CLI tools | Claude Code and Codex authentication and ClickUp access |
| Hermes | Independent process lifecycle and connection |
| End-to-end | One synthetic task and output return, then controlled concurrent tasks |

If the VPS can host the persistent browser and approved dispatch, one machine is sufficient. If not, retain CLI processes and Hermes on Hetzner and use an existing desktop only for browser-dependent work; validate this before purchasing anything. Do not add an orchestration service merely to split hosts. ClickUp remains the centre. No local model inference GPU is needed; media processing and concurrency require measurement. The exact VPS specification, running services, browser access and capacity are unknown. No SSH login, installation, purchase or account change performed. Instinct deferred; no ChatGPT Work; Muse's direct connector remains unverified.

Sources: [Antigravity SSH](https://antigravity.google/docs/ssh/), [Browser use](https://antigravity.google/docs/browser/), [Browser command](https://antigravity.google/docs/commands/browser/), [Linux download](https://antigravity.google/download/linux).

[Previous chapter](23-physical-execution-environment.md) · [Reading guide](README.md)
