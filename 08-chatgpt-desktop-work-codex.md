# ChatGPT desktop app — Chat, Work and Codex

*4 December 2026 · Conversation record.*

> **User:** what about chatgpt app. it has chat and work

Yes. The new ChatGPT desktop app is worth investigating separately because it contains three distinct execution environments.

```mermaid
flowchart TD
    A["ChatGPT Desktop App"] --> B["Chat — Conversation and reasoning"]
    A --> C["Work — Multi-step professional work"]
    A --> D["Codex — Engineering and tool execution"]
```

OpenAI confirms that Chat and cloud Work conversations sync between the desktop app and the website. Codex maintains a separate conversation history. Desktop Work can also access local files and applications with permission.

However, **having a native desktop application does not automatically mean that other software can communicate with its sessions through an API.**

That is the specific capability we need to investigate for RoboThink.

## 1. Can Neon communicate with each environment?

| Capability | Chat | Work | Codex |
|---|---|---|---|
| Start manually in desktop app | Yes | Yes | Yes |
| Start through a supported external event | Not established | Yes | Yes, through SDK/API |
| Send a new message directly through an API | No documented API | No documented general session API | Yes |
| Resume a session programmatically | No documented API | No documented general session API | Yes |
| Retrieve responses programmatically | No documented API | Via connected tools, if configured | Yes |
| Access local files | Limited | Yes, with permission | Yes, with permission |

The interesting discoveries are **event-triggered Work tasks** and the **Codex App Server**.

## 2. ChatGPT Work can receive external triggers

Work now supports event-triggered tasks through Gmail, Slack and GitHub. These tasks can start automatically when a supported event occurs.

This gives us a possible route to using the actual ChatGPT Work harness without browser automation.

```mermaid
flowchart TD
    A["ClickUp — Customer research card becomes Ready"] --> B["Neon — Antigravity sends structured work request to dedicated Gmail inbox"]
    B --> C["ChatGPT Work — Configured Gmail event triggers research task"]
    C --> D["Astra 6.2 High — Performs research if available in task"]
    D --> E["Connected tool — Submits research report to ClickUp"]
```

*Proposed integration using documented event triggers. The complete flow needs testing.*

This is not direct API access to an arbitrary Work conversation. But it may achieve the outcome we need: an external system initiates work inside the ChatGPT product.

There are account-specific limits on the number of tasks, event frequency and model availability. We would also need a connected tool that can return the completed work.

## 3. Codex has a genuine session API

This is a much more powerful capability from an engineering perspective.

OpenAI documents the **Codex App Server**, which can be started on a computer using:

```bash
codex app-server
```

It provides a JSON-RPC interface that allows another application to control Codex conversations.

| API method | Purpose |
|---|---|
| `thread/start` | Create a conversation |
| `thread/list` | List conversations |
| `thread/resume` | Resume an existing thread |
| `turn/start` | Send a new instruction |
| `turn/steer` | Guide work already in progress |
| `turn/interrupt` | Interrupt work |
| `turn/completed` | Receive completion notification (event, not a request method) |

OpenAI also provides TypeScript and Python SDKs for programmatically operating and resuming Codex threads.

```mermaid
flowchart TD
    A["Neon coordinator — External software"] <--> B["Codex App Server — JSON-RPC / SDK"]
    B --> C["Research — Codex thread"]
    B --> D["Creative — Codex thread"]
    B --> E["Engineering — Codex thread"]
```

Neon could maintain separate Codex threads for different crafts, send them new instructions and obtain their responses without opening a browser.

But these are **Codex threads**, not Chat or Work conversations. The fact that all three appear in one desktop application does not make their session APIs interchangeable.

## 4. What I would test for RoboThink

Test the Work event route, the Workspace Agent API route, and the Codex SDK/App Server route against the same research work card. Check whether the preferred model and effort are available, whether tools work, whether outputs return reliably, and whether the resulting research is acceptable. Preserve the user's preference for ChatGPT.com rather than silently switching crafts to Codex.

| Route | Primary benefit | Main limitation |
|---|---|---|
| Work + supported app event | Uses the actual Work harness | No general direct session API; triggers and limits are constrained |
| Published Workspace Agent | Dedicated, API-triggerable ChatGPT specialist | Output needs separate return tool; workspace and model eligibility |
| Codex App Server / SDK | Direct thread and turn control; readable outputs | Separate harness and history; equivalence to Work unproven |

**Conclusion:** If the objective is to programmatically drive a persistent conversation with both input and output, Codex is the most directly documented option among the desktop app's three experiences. If the objective is specifically to preserve ChatGPT Work's capabilities, supported event-triggered Work tasks and published Workspace Agents are the routes to test.

No live runs or access tests were performed. No assigned model or harness has changed.

## Documentation checked

- [Moving to the new ChatGPT desktop app](https://help.openai.com/en/articles/20001276-moving-to-the-new-chatgpt-desktop-app)
- [ChatGPT Work and Codex](https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex)
- [Scheduled tasks in ChatGPT](https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt)
- [Codex App Server](https://learn.chatgpt.com/docs/app-server)
- [Codex SDK](https://learn.chatgpt.com/docs/codex-sdk)
- [Workspace Agent trigger API](https://learn.chatgpt.com/workspace-agents/trigger-runs)

[Previous chapter](07-chatgpt-session-api.md) · [Reading guide](README.md)
