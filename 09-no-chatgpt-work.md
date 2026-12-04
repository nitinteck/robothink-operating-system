# Execution rule — Do not use ChatGPT Work

*4 December 2026 · User decision.*

> **User:** One rule: I do not want to use ChatGPT work. It is not an effective place.

## Decision

ChatGPT Work is excluded from RoboThink's execution architecture. This includes indirect routes that trigger Work through Gmail, Slack or GitHub.

The user's existing assignments to Astra 6.2 High on ChatGPT.com refer to the ordinary Chat experience, not ChatGPT Work.

## Consequence for the investigation

| Execution environment | Status |
|---|---|
| ChatGPT Work | Excluded. Do not investigate or implement as a craft harness. |
| Ordinary ChatGPT on ChatGPT.com or desktop Chat | Retain as the preferred environment for the assigned crafts. Programmatic triggering remains unresolved. |
| Codex | Eligible for investigation; do not replace the user's existing craft assignments without agreement. |
| Workspace Agents | Consider only if the actual execution environment is independent of ChatGPT Work and meets the user's requirements; verify before adopting. |
| OpenAI API-based harness | Candidate only; not assumed equivalent to ordinary ChatGPT. |
| Claude Code, Antigravity, Instinct, Hermes, Muse | Existing assignments unchanged. |

The earlier chapters remain intact as a chronological record of the discussion. This decision supersedes any earlier proposals to use ChatGPT Work.

The next question is how to deliver work to ordinary ChatGPT or an acceptable alternative harness and retrieve its output without depending on Work.

No model or other harness assignment has changed.

[Previous chapter](08-chatgpt-desktop-work-codex.md) · [Reading guide](README.md)
