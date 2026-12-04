# Ordinary ChatGPT — separate the trigger from the work

*4 December 2026 · Conversation record. Browser orchestration is a proposal, not a validated or authorised production integration.*

> **User:** Let's break ChatGPT in the browser. It can read and write to GitHub or to other external applications. The question is: how do we trigger it? One way I know of is browser orchestration. where we open a new ChatGPT session in the browser and trigger it with a prompt. The prompt can give it a specific understanding of what needs to be done for it to read its tasks or whatever pending stuff is in the room. It does all that, updates it back into Clickup, GitHub, or wherever, and done, and the The triggering agent, which could be Neon, the coordinator Neon, can completely do this via multiple different browser tabs and multiple different ChatGPT.com sessions.

Yes. You have identified a useful architectural distinction.

**Neon does not need to manage the ChatGPT conversation. It only needs to initiate the work.**

ChatGPT already has the intelligence and, where configured, the tools to read information, perform work and write the results to external systems.

This means we can separate two responsibilities:

- **Triggering:** Start a ChatGPT session and give it a work reference.
- **Execution:** ChatGPT retrieves its instructions, performs the work and submits the result.

The common workboard remains the connection between them.

## 1. Your proposed operating model

```mermaid
flowchart TD
    A["ClickUp — Common Workboard<br/>Three ready work cards"] --> B["Neon — Antigravity<br/>Initiate separate jobs"]
    B --> C["Tab 1 — ChatGPT<br/>Research<br/>Independent job"]
    B --> D["Tab 2 — ChatGPT<br/>Strategy<br/>Independent job"]
    B --> E["Tab 3 — ChatGPT<br/>Image creation<br/>Independent job"]
    C --> F["Results submitted directly<br/>ClickUp · GitHub · Asset storage"]
    D --> F
    E --> F
```

Conceptual browser-dispatch design, not a verified or approved unattended integration.

Notice that the results do not need to travel back through the browser controller.

The specialists can submit their results directly to the room using their authorised connectors. That removes much of the complexity of managing a conversation remotely.

## 2. The prompt becomes the instruction to start work

We do not need to send the entire campaign context in the prompt. ChatGPT can obtain the context from the business systems.

For example, a specialist could receive this instruction:

> **Example — initial prompt for a research job**
>
> You are working at the Customer Research station in the RoboThink Customer Acquisition Room.
>
> Your assigned work card is CA-024.
>
> Retrieve the card from ClickUp. Read the craft instructions, campaign brief and referenced business information.
>
> Perform the assigned research. Check your output against the acceptance criteria.
>
> Submit the result to the original ClickUp card using your authorised tools.
>
> If information is missing, record the missing information against the card. Do not invent it.
>
> Stop when the result or blocker has been recorded.

This prompt is deliberately small. It tells ChatGPT **where to find the work**, rather than trying to contain all the work.

There are four sources of context.

```mermaid
flowchart TD
    A["Craft instructions — GitHub<br/>How to perform customer research"] --> E["Ordinary ChatGPT session<br/>Astra 6.2 High — preferred configuration"]
    B["Work instructions — ClickUp<br/>What needs to be done now"] --> E
    C["Business context — Knowledge library<br/>What RoboThink already knows"] --> E
    D["Business data — GHL and other sources<br/>Customer and campaign evidence"] --> E
```

The role is recreated through instructions and tools. It does not need to exist as a permanently running AI conversation.

## 3. The important change: separate launching work from monitoring work

Neon should not sit in front of a ChatGPT tab and wait for an answer.

It should monitor the workboard.

| Work card | Job | Status |
|---|---|---|
| CA-024 | Customer research | Running |
| CA-025 | Creative strategy | Result submitted |
| CA-026 | Image generation | Missing information |

**Neon monitors ClickUp, not the text appearing in each conversation.**

A job is complete when its work product is submitted and registered on the workboard, not when ChatGPT stops generating text.

This also means Neon does not need to extract the conversation response from the ChatGPT webpage.

## 4. Dispatch is a separate, replaceable capability

| Component | Responsibility |
|---|---|
| ClickUp | Authoritative work card and state |
| Neon | Select and dispatch eligible work |
| Launch mechanism | Start the chosen harness |
| ChatGPT | Perform the assigned craft using authorised tools |
| Result submission | Register the output, evidence or blocker |
| Coordinator | Observe the recorded status and route subsequent work |
| Quality reviewer | Accept the result or return it for correction |

Use an exact work ID and a unique execution ID. Claim the ready card before dispatch. Do not tell multiple workers to pick any available card. A submission must match the work and execution IDs. If a result does not arrive, check the recorded state before retrying. A submitted result is not an accepted result.

## 5. Important boundary: browser orchestration versus supported access

The design separates the launch from output retrieval. It does not require scraping the ChatGPT answer or calling private conversation endpoints.

Nevertheless, automated launching of ordinary ChatGPT browser sessions is not a documented supported integration that we have verified. OpenAI's individual terms prohibit automated/programmatic extraction of output, and the business agreement restricts extraction to permitted methods. Both restrict circumventing usage limits or protective measures. The absence of webpage scraping is not evidence that unattended multi-tab orchestration is authorised. Verify the applicable account terms and obtain confirmation that the proposed automated access is permitted before production use. Do not bypass login, confirmation or rate-limit controls.

The same architecture works with a human opening an ordinary ChatGPT session and submitting the short work prompt, or a supported API trigger. The latter could use a published Workspace Agent, if it is independently verified to meet the ordinary ChatGPT requirement and not depend on ChatGPT Work. The documented Workspace Agents API accepts trigger input, can return a run identifier for status polling and does not return the answer itself. An authorised result submission tool remains necessary.

**ChatGPT Work remains excluded.** No model or harness assignment changes here.

## 6. First test

1. Create two sample ClickUp cards with different craft instructions and fictional campaign data.
2. Start two ordinary ChatGPT sessions manually, using the preferred model if available.
3. Give each the exact work ID. Confirm each obtains only its assigned context.
4. Have each use an authorised tool to submit its result against the correct card.
5. Check the workboard independently. Test missing information and a failed submission.
6. Only after this passes, validate a permitted automatic launch mechanism and bounded concurrency.

The first test deliberately separates whether ChatGPT can execute the job and return the result from whether it can be launched automatically. No live test, permissions check, or automatic launch has been performed in this turn.

**Key architectural decision:** The launch mechanism is replaceable. The room's interface is a work reference in and a recorded result out.

## Sources

- [OpenAI individual terms](https://platform.openai.com/policies/terms-of-use/)
- [OpenAI UK/Europe terms](https://openai.com/policies/eu-terms-of-use/)
- [OpenAI Services Agreement, section 3](https://openai.com/policies/services-agreement/)
- [Workspace Agent trigger API](https://learn.chatgpt.com/workspace-agents/trigger-runs)
- [Workspace Agents for Business and Enterprise](https://help.openai.com/en/articles/20001143-chatgpt-workspace-agents-for-enterprise-and-business)

[Previous chapter](09-no-chatgpt-work.md) · [Reading guide](README.md)
