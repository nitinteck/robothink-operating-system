# How work physically moves through the room

*4 December 2026 · Conversation record. Visual components are represented as GitHub-renderable Mermaid diagrams, tables and example cards. Proposed implementation routes are not live-tested integrations.*

> **Original user question:** now the next question i have is how are the individual crafts are triggered, how do they receive inputs and how do they send back response or outputs.

This is the next major thing we need to solve.

We know who performs each craft. We know which models and harnesses we want to use. We have also established ClickUp as the common workboard.

Now we need to make these independent systems work together.

Every craft station must support three things:

| Trigger | Input | Output |
| --- | --- | --- |
| How does the specialist know that new work is available? | How does the specialist receive the information and instructions necessary to do the work? | How does the specialist return the completed work to the common workboard? |

If we solve these three things for each harness, we can connect the entire room without requiring agents to maintain conversations with one another.

## 1. The universal operating mechanism

Every craft should work in fundamentally the same way, irrespective of the model or harness.

```mermaid
flowchart TD
    A["Common Workboard — ClickUp<br/>A work card becomes ready"] --> B["Coordinator<br/>Select the craft and its assigned harness"]
    B --> C["Work package<br/>Instructions + inputs + context"]
    C --> D["Specialist harness<br/>Model + craft skills + tools<br/>Performs the work"]
    D --> E["Result package"]
    E --> F["ClickUp — Review and accept result"]
    F -.-> A
    classDef board fill:#ecfdf5,stroke:#0f766e,color:#172033
    class A,F board
```


The coordinator does not need to understand how to write advertising copy, analyse marketing performance or generate images.

It needs to know how to commission that work and receive the result.

## 2. What actually triggers a craft?

The immediate trigger for every specialist is an eligible work card becoming **Ready**.

But different business events cause different cards to become ready.

| Business event | New work card |
| --- | --- |
| A new campaign is commissioned | Campaign context and research |
| Customer research is accepted | Positioning and strategy |
| A creative brief is accepted | Copywriting and image production |
| A campaign is underperforming | Performance diagnosis |
| Nitin authorises a change | Implementation of the change |

ClickUp has a mechanism called **webhooks**. It can send an automatic notification to our coordination software when a task changes status. This is a documented capability of its API. [ClickUp webhooks](https://developer.clickup.com/docs/webhooks)

Think of a webhook as a doorbell. When a work card becomes ready, ClickUp rings the doorbell. The coordination software checks the card and starts the correct specialist.

We do not need 25 agents continuously checking whether they have work.

## 3. Introduce a new component: the harness adapter

We have several different harnesses. Each has a different way of receiving instructions and returning results.

We need a small adapter for each harness.

```mermaid
flowchart TD
    A["ClickUp work card"] --> B["Work routing service<br/>One common work package"]
    B --> C["ChatGPT<br/>API adapter"]
    B --> D["Claude Code<br/>CLI adapter"]
    B --> E["Antigravity<br/>CLI adapter"]
    B --> F["Muse<br/>To verify"]
    C --> G["Specialist performs work"]
    D --> H["Specialist performs work"]
    E --> I["Specialist performs work"]
    F --> J["Specialist performs work"]
    G --> K["Results returned to ClickUp"]
    H --> K
    I --> K
    J --> K
```


Think of an adapter as a travel plug. The device is the same, but different countries have different electrical sockets.

Our work package remains the same. The adapter translates it into the method that the selected harness understands.

**We need an adapter for each execution environment, not one for each craft.**

For example, the same Claude Code adapter can handle video scripting with Opus and performance diagnosis with Fable.

## 4. How do we trigger each actual harness?

I checked the current documentation. There is a particularly useful capability in ChatGPT that may solve a significant part of our problem.

### A. ChatGPT.com — Workspace Agents

OpenAI provides **Workspace Agents** with an API that allows external software to start a configured agent inside ChatGPT.

These agents can have their own instructions, skills, connected applications, model selection and reasoning effort. [OpenAI Help Center](https://help.openai.com/en/articles/20001143-chatgpt-workspace-agents-for-enterprise-and-business)

This means we could create the customer researcher, positioning strategist and other crafts as configured Workspace Agents.

```mermaid
flowchart TD
    N0["ClickUp — Customer research card becomes Ready"]
    N1["Workspace Agent trigger API — Starts the Customer Research Agent"]
    N2["ChatGPT Workspace Agent — Preferred model: Astra 6.2 High, subject to availability<br/>Research skills · RoboThink context · Web research · Business data access"]
    N3["Submit research report — Through an authorised connector or custom MCP tool"]
    N4["ClickUp — Review"]
    N0 --> N1
    N1 --> N2
    N2 --> N3
    N3 --> N4
```


There is one important limitation. The Workspace Agent trigger API can start a run and provides beta support for checking its status, but **it does not currently return the agent's actual response through that API.** [Workspace Agent trigger documentation](https://learn.chatgpt.com/workspace-agents/trigger-runs)

We must therefore give the agent a separate tool to submit its work.

For example, the agent can call a custom MCP tool named `submit_result` after completing its research. That tool sends the result to our coordination service.

This is the route I would investigate first for your 13 ChatGPT-assigned crafts. Workspace Agents require eligible business or organisational workspace access. We must also verify that your preferred model and reasoning effort are available in this environment.

We should not assume that an arbitrary existing ChatGPT.com conversation can be triggered through this API.

### B. Claude Code — Fable and Opus

This is more straightforward.

Claude Code supports non-interactive execution through its command-line interface and Agent SDK. It can receive a task from software and return structured results. [Claude Code programmatic usage](https://code.claude.com/docs/en/headless)

```mermaid
flowchart TD
    N0["ClickUp — Performance diagnosis card is Ready"]
    N1["Claude Code adapter — Starts a new execution with Fable"]
    N2["Fable 5.2 — Reads CRM and advertising data. Performs diagnosis"]
    N3["Claude Code — Returns report, files and execution status"]
    N4["ClickUp — The diagnostic report is available for review"]
    N0 --> N1
    N1 --> N2
    N2 --> N3
    N3 --> N4
```


The same mechanism works for Opus performing video scripting, video generation and video editing.

For video generation, Claude Code must have access to the approved Higgsfield or Fal integration. The video-generation service performs the actual generation.

### C. Antigravity — Neon

Antigravity also has a documented command-line interface that supports automatic execution, model selection and structured JSON output. [Antigravity headless mode](https://antigravity.google/docs/cli/headless/)

This is suitable for testing:

- Room coordination where judgement is necessary.
- Technical production.
- Quality verification.
- Fallback performance measurement.

The coordinator can start a separate Neon execution for a specific piece of work, instead of maintaining one enormous Antigravity conversation containing every campaign.

### D. Muse — Distribution

We retain Muse as your preferred distribution platform.

Meta describes Muse as an agent that can perform business work, with approval controls for publishing and spending. [Meta for Business](https://business-auth.facebook.com/business/learn/lessons/muse-business-setup)

However, I have not established a documented external dispatch API that lets our coordinator submit a ClickUp work card to Muse and automatically retrieve its result.

For the first implementation, we should test a human-assisted handover. If Muse cannot receive work automatically, the approved Codex fallback can be evaluated for this purpose.

### E. Human — Customer conversion

The human team works with customers through GoHighLevel.

They receive assigned opportunities or enquiries. They speak to parents, answer questions and facilitate bookings.

The result is recorded in GoHighLevel. The room retrieves the relevant conversion figures.

There is no need to create an AI agent to simulate a human responsibility that we have explicitly assigned to humans.

### F. Instinct and Hermes

These support the executive and human communication layers.

Hermes has documented [webhook](https://hermes-agent.nousresearch.com/docs/user-guide/messaging/webhooks) and [API](https://hermes-agent.nousresearch.com/docs/user-guide/features/api-server) capabilities.

Instinct remains the preferred harness for Donna and the separate Chief of Staff. Its external triggering and result-return capabilities still require verification.

We must establish who controls the Chief of Staff's WhatsApp number. We should not assume that Instinct and Hermes can independently operate the same number without conflicts.

## 5. What is currently feasible?

| Harness | How it receives work | How it returns work |
| --- | --- | --- |
| ChatGPT Workspace Agents | API trigger | Authorised result-submission tool |
| Claude Code | CLI / Agent SDK | Structured response and files |
| Antigravity | CLI | Structured response and files |
| Codex | Managed Codex harness through Agents API, if validated | Session output and artifacts |
| Muse | Initially human-assisted | Deployment report and platform records |
| Human | GHL assignment or ClickUp card | CRM updates or accepted work product |
| Hermes | API, webhook or WhatsApp message | Message delivery and structured record |
| Instinct | Dedicated communication channel, to be tested | Executive request or briefing, to be tested |

The Codex-based Agents API also provides a programmatic execution route with session events and output retrieval. It is a candidate fallback, not evidence that it produces identical results to your preferred ChatGPT.com configuration. [Agents API](https://developers.openai.com/api/docs/guides/agents-api/overview) · [Session results](https://developers.openai.com/api/docs/guides/agents-api/sessions)

---

## 6. What exactly goes into the work package?

Imagine we are sending a job to the image-generation specialist.

It should not receive an entire transcript of Nitin's conversations. It should receive the specific information necessary to do the work.

> **Work card: CHRISTMAS-031 — Ready**
>
> **Produce a Christmas camp advertising image**
>
> **Craft:** Image generation
>
> **Model and harness:** Astra 6.2 High — ChatGPT.com, with managed image generation
>
> **Instructions:** Produce three image options using the approved creative brief.
>
> **Input materials:** Approved creative brief; RoboThink brand guidelines; approved camp photographs; advertisement copy; required image dimensions.
>
> **Expected output:** Three image files and a short explanation of each.
>
> **Constraints:** Use accurate product information. Do not invent facilities or instructors. Do not publish the images.
>
> **Acceptance criteria:** Images meet the creative brief, brand requirements and specified dimensions.

There are four sources of input.

```mermaid
flowchart TD
    A["Craft instructions<br/>How to perform image production"] --> E["Complete work package<br/>Everything necessary for this particular job"]
    B["Business knowledge<br/>RoboThink brand and product information"] --> E
    C["Campaign context<br/>Christmas camp details and approved offer"] --> E
    D["Work-specific inputs<br/>Creative brief, photographs and image sizes"] --> E
```


The craft instructions can remain permanently configured in the harness. The coordinator supplies the correct campaign context and work-specific inputs for each execution.

---

## 7. What exactly comes back?

The specialist returns a result package. This can contain documents, images, videos, code, analysis or evidence of an action.

> **Result: CHRISTMAS-031 — Submitted**
>
> **Three advertising image options**
>
> Option A.png · Option B.png · Option C.png
>
> **Work ID:** CHRISTMAS-031
>
> **Execution status:** Completed
>
> **Output location:** Approved asset storage
>
> **Model and harness:** Actual configuration used
>
> **Quality check:** Awaiting independent review
>
> **Next dependency:** Creative verification
>
> *Illustrative result card, not actual generated advertisements.*

The files can remain in controlled Google Drive or other asset storage. ClickUp contains the result, references to the files and the status of the work.

We should not transfer large images and videos between agents through chat messages.

Most importantly, a completed execution is not the same as accepted work. The output must pass its acceptance criteria before the coordinator releases the next dependent work card.

## 8. Define the trigger, input and output for all 25 crafts

Now we can apply this model to every craft in your register.

The trigger column below describes the business condition that causes work to become available. The common technical trigger remains the Ready work card.

| Craft | When to trigger | Main input | Required output |
| --- | --- | --- | --- |
| 01. Room coordination | New event or ready work | Workboard and routing rules | Assignment or escalation |
| 02. Campaign context | New campaign | Product, budget and targets | Verified brief |
| 03. Customer research | Brief available; knowledge gap | Brief and customer evidence | Customer insights |
| 04. Market research | Brief available; research needed | Product and market | Market findings |
| 05. Positioning | Research available | Customer and market insights | Value proposition |
| 06. Offer design | Proposition established | Pricing and commercial limits | Proposed offer |
| 07. Acquisition strategy | Relevant planning inputs available | Proposition, offer and objectives | Acquisition plan |
| 08. Conversion design | Customer journey needs design | Strategy and CRM context | Conversion plan |
| 09. Creative strategy | Acquisition plan approved | Audience, proposition and offer | Creative brief |
| 10. Copywriting | Creative brief accepted | Brief and brand guidelines | Finished copy |
| 11. Image generation | Image brief accepted | Brief and reference assets | Images |
| 12. Image variations | Base image accepted | Base image and format needs | Image variants |
| 13. Graphic layout | Required assets ready | Images, copy and brand | Finished layouts |
| 14. Video scripting | Video brief accepted | Proposition and video requirements | Script and shots |
| 15. Video generation | Script and shot plan accepted | Shot instructions and references | Video clips |
| 16. Video editing | Required footage ready | Clips, footage and script | Finished video |
| 17. Technical production | Technical work approved | Page or integration specification | Working software |
| 18. Distribution | Launch package authorised | Assets, targeting and budget | Deployment record |
| 19. Customer conversion | Enquiry arrives | Customer opportunity and offer | Booking or recorded outcome |
| 20. Performance measurement | Scheduled review or data event | Ads, CRM and payment data | Reliable performance figures |
| 21. Performance diagnosis | Problem or review identified | Metrics and supporting evidence | Diagnostic report |
| 22. Intervention design | Diagnosis accepted | Findings and constraints | Proposed improvement |
| 23. Experiment evaluation | Measurement window ends | Baseline and test results | Evaluation report |
| 24. Knowledge curation | Validated finding available | Accepted evidence and results | Reusable knowledge |
| 25. Quality verification | Work product submitted | Output and acceptance criteria | Accept or return for correction |

These are initial trigger rules. A campaign can reuse existing valid work instead of repeating every station.

## 9. What happens when a specialist cannot complete its work?

The specialist must be able to return something other than a successful result.

| Execution result | Meaning | Next action |
| --- | --- | --- |
| Completed | The required output exists. | Send to quality review. |
| Missing information | The specialist needs additional context. | Create an information request. |
| Failed | The harness or tool could not finish. | Retry safely or use an approved fallback. |
| Approval required | The proposed action exceeds its authority. | Send an approval request through the Chief of Staff. |

For example, the image specialist discovers that the camp dates are missing.

It returns an information request. The original card becomes Blocked. The Chief of Staff can obtain the dates from Nitin through Donna or the authorised WhatsApp channel.

Once the information is recorded, the coordinator can resume the work.

We must also prevent duplicate executions. If ClickUp sends the same notification twice, the coordinator should not create two videos or launch two advertising campaigns. Ordinary software should enforce this rule.

---

## 10. What I would implement first

We should not build 25 agents yet.

We should prove that one complete piece of work can travel from ClickUp to each major harness and back.

| Test | Harness | Complete loop |
| --- | --- | --- |
| 01 | Antigravity | ClickUp → Neon → technical report → ClickUp |
| 02 | Claude Code | ClickUp → Fable → diagnostic report → ClickUp |
| 03 | ChatGPT Workspace Agents | ClickUp → Astra research agent → research report → ClickUp |
| 04 | Creative production | ClickUp → image or video production → asset storage → ClickUp |
| 05 | Human communication | ClickUp → Chief of Staff / Hermes → WhatsApp → verified reply |
| 06 | Distribution | Approved work card → Muse or approved fallback → deployment evidence |

Start with read-only or draft-producing jobs. Test failure, missing information and duplicate notifications before giving the execution system permission to modify campaigns or spend money.

Once each adapter works, the remaining crafts can reuse it.

The important architectural outcome of this investigation is that we have introduced a new layer between the workboard and the specialists: **a standard dispatch and result-return mechanism.**

The room does not care whether work is performed in ChatGPT, Claude Code, Antigravity or by a human. It cares that the correct specialist receives the correct inputs and returns an acceptable result.

**Validation status:** Provider documentation was checked. The proposed custom MCP result-submission tool, the model/harness availability in RoboThink's accounts, WhatsApp control and Muse/Instinct integrations have not been tested. No execution configurations have been changed.

[Previous: Final execution assignments](05-final-execution-assignments.md) · [Reading guide](README.md)
