# Can we talk to an existing ChatGPT session through an API?

*4 December 2026 · Conversation record.*

> **User:** chatgpt session access via api is somehting i am not clear about. for example we have this active sesseion here. how do i talk to this session aithout browser.

There is an important distinction here.

**There is currently no documented public API that lets an external program send a new message into this exact, existing ChatGPT conversation using its conversation ID.**

For example, Neon cannot simply call a ChatGPT API with this conversation's URL and ask me to continue our RoboThink investigation.

The Workspace Agents API is a different mechanism. It triggers a configured agent in ChatGPT; it is not a general API for accessing your existing ChatGPT conversations.

## 1. Three different types of conversations

| Type | Can software send another message without a browser? |
|---|---|
| Existing ordinary ChatGPT conversation (like this one) | No documented public API |
| Conversation created through a published Workspace Agent API trigger | Yes, using the same caller-defined conversation_key |
| OpenAI Responses API conversation | Yes, using its own API conversation ID; separate from ordinary ChatGPT chats |

```mermaid
flowchart TD
    A["External software — Neon"] --> B["Ordinary existing ChatGPT conversation"]
    B --> C["No documented public message API"]
    A --> D["Published Workspace Agent"]
    D --> E["Agent conversation — reusable conversation key"]
    A --> F["Responses API"]
    F --> G["Separate API conversation"]
```

## 2. What the Workspace Agents API actually lets us do

Set up and publish a Workspace Agent in an eligible Business or Enterprise workspace. Enable its API channel. Obtain an authorised Workspace Agent access token. Then send a request such as:

```http
POST https://api.chatgpt.com/v1/workspace_agents/agtch_EXAMPLE/trigger
Authorization: Bearer <workspace-agent-access-token>
Content-Type: application/json
```

```json
{
  "conversation_key": "robothink-christmas-research",
  "input": "Read work card CA-024 and produce the customer research report."
}
```

The service queues the work and returns a conversation URL with HTTP 202. If you send another request to the same published agent with the same conversation_key, it continues that agent conversation. This key is not the conversation ID in the URL of an existing ordinary chat.

The trigger API does not return the actual answer. Status polling is available in beta. To bring the report back to ClickUp, the agent would need an authorised write tool, such as the proposed custom MCP result-submission tool.

## 3. What I recommend for RoboThink

Do not make an existing ChatGPT session the execution endpoint for a craft station. Instead, publish a dedicated Workspace Agent and give it the relevant craft instructions, tools and context. Use a campaign-specific conversation key when continuity is useful; use a work-specific key when isolation is preferable. Keep accepted work products and essential business context in ClickUp and controlled storage.

The exact Astra 6.2 High availability, workspace eligibility and result-submission route still need live testing. A Workspace Agent is not proof of identical behaviour to the current ChatGPT session. If an API-based harness is used instead, it has separate conversation state and must receive the necessary context explicitly.

Sources checked: [Workspace Agent trigger API](https://learn.chatgpt.com/workspace-agents/trigger-runs), [Workspace Agent access tokens](https://learn.chatgpt.com/workspace-agents/authentication), [Workspace Agents for Enterprise and Business](https://help.openai.com/en/articles/20001143-chatgpt-workspace-agents-for-enterprise-and-business), [Responses API conversation state](https://developers.openai.com/api/docs/guides/conversation-state?api-mode=responses).

No API token, live run or account capability has been tested. No existing conversation was accessed via API. No private conversation ID is published here.
