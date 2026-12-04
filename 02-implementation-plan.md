# **RoboThink — Implementation Plan**

We should build the Customer Acquisition Room on three parallel tracks:

1. **Build the room:** Set up ClickUp, the common workboard and connections to the business systems.
2. **Build the crafts:** Define how each specialist performs its work and what it must produce.
3. **Build the execution system:** Select the best model, harness and tools for each type of work.

I would not select a single AI platform for the entire room. Different types of work need different capabilities.

For example, the best system for researching customer behaviour may not be the best system for producing advertising images or operating GoHighLevel.

## **1. The implementation architecture**

![02 architecture](visuals/02-architecture.svg)


ClickUp is the common interface for humans and agents. It does not need to execute every piece of work itself.

# **Track A — Build the room**

## **2. Configure ClickUp**

Create one Space called **Customer Acquisition Room**.

### **Customer Acquisition Room**

![02 clickup space](visuals/02-clickup-space.svg)


**Campaign register**

All active and historical campaigns

**Common workboard**

All work across all campaigns

**Craft register**

The 18 specialist responsibilities

**Knowledge library**

Business knowledge and craft instructions

**Decision register**

Decisions and approvals

**Room dashboard**

Campaign results and exceptions

Use a common task list with campaign identifiers and craft identifiers. Create filtered views rather than duplicating work across separate lists.

This lets Nitin see the entire room, a single campaign or a single specialist's work queue.

### **Define work card fields**

| Field               | Example                          |
| ------------------- | -------------------------------- |
| Work ID             | CA-0024                          |
| Campaign            | Christmas camp                   |
| Craft               | Performance diagnosis            |
| Required outcome    | Understand poor conversion       |
| Inputs              | CRM records and advertising data |
| Expected output     | Diagnostic report                |
| Acceptance criteria | Findings supported by evidence   |
| Priority            | High                             |
| Dependencies        | Performance data available       |
| Model               | GPT-6.2                          |
| Harness             | ChatGPT Work                     |
| Status              | Ready                            |
| Authority           | Read-only access                 |

Every work card should also record the actual execution configuration and link to the finished work.

## **3. Establish the work card lifecycle**

![02 card lifecycle](visuals/02-card-lifecycle.svg)


**Example:** A copywriter completes three advertising headlines. The card moves to Review. If the headlines meet the acceptance criteria, the card moves to Accepted. The accepted copy becomes available to the production specialist.

The system must distinguish between finished work and accepted work.

## **4. Connect the business systems**

![02 business systems](visuals/02-business-systems.svg)


We need two types of connections.

One lets the specialists obtain information. The other lets them perform authorised actions.

**ClickUp**

Read work cards, attach results and update work status.

**GoHighLevel**

Read customer enquiries, opportunities, conversations and bookings.

**Meta Ads**

Read advertising results and deploy approved advertisements.

**Google Drive or asset storage**

Store research, creative assets, reports and campaign materials.

**Booking and payment systems**

Confirm actual purchases, refunds and available capacity.

ClickUp and HighLevel both provide documented APIs. ClickUp supports task creation, custom fields and dependencies. HighLevel supports customer data, conversations, appointments, payments and webhooks.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://developer.clickup.com\&sz=32)

ClickUp+2



**Example:** The analyst can read advertising expenditure from Meta and compare it with confirmed bookings from the booking system. It then attaches its report to a ClickUp work card.

Initially, give analytical specialists read-only access. Give operators narrowly defined write access when their work requires it.

# **Track B — Select the model and harness**

## **5. We need to make one important technical distinction**

![02 harness types](visuals/02-harness-types.svg)


There are two ways to operate the specialists.

**Interactive harness**

Someone opens the application and starts the work.

ChatGPT Work

Claude Cowork

Antigravity desktop

Example: Ask ChatGPT Work to research parents' buying motivations.

**Programmatic harness**

Software starts the work automatically.

Antigravity CLI

OpenAI Agents SDK

OpenAI Agents API

Example: A ready ClickUp card automatically starts a research job.

This distinction is critical to our implementation.

I found three useful documented capabilities:

- **Antigravity CLI** supports headless execution, model selection and machine-readable results. Our coordinator can potentially start and monitor work through it.&#x20;

  [image](https://www.google.com/s2/favicons?domain=https://antigravity.google\&sz=32)

  Google Antigravity Docs+1

- **OpenAI Agents API** supports creating agent sessions and submitting tasks to an OpenAI-managed execution environment.&#x20;

  [image](https://www.google.com/s2/favicons?domain=https://developers.openai.com\&sz=32)

  OpenAI API

- **OpenAI Agents SDK** supports configuring specialists with their own models, instructions, tools and structured outputs.&#x20;

  [image](https://www.google.com/s2/favicons?domain=https://developers.openai.com\&sz=32)

  OpenAI API+1



This gives us credible routes to automatic execution. We do not have to depend on opening a browser and manually typing instructions into different AI applications.

However, an API-based agent is not automatically equivalent to ChatGPT Work. We must test whether it produces work of comparable quality.

## **6. Build an execution profile register**

![02 execution profiles](visuals/02-execution-profiles.svg)


Instead of configuring a model and harness separately for every work card, we create reusable execution profiles.

EP-01

Advanced thinking

Model

**GPT-6.2 Astra**

Harness

ChatGPT Work / OpenAI agent runtime

Fallback candidate

Fable 5.2 + Claude-compatible runtime

Example: Complex marketing strategy and diagnosis

EP-02

Routine thinking and writing

Model

**GPT-6.2 Sol**

Harness

ChatGPT Work / OpenAI agent runtime

Fallback candidate

Opus 5.5 + Claude-compatible runtime

Example: Copywriting, research summaries and routine analysis

EP-03

Image production

Model

**GPT-Image Sunburst / Flare**

Harness

ChatGPT / OpenAI Image API

Fallback candidate

Nano Banana 2 + compatible harness

Example: Advertising images and image editing

EP-04

Engineering

Model

**Gemini 4 Neon**

Harness

Antigravity CLI / desktop

Fallback candidate

Opus 5.5 + Antigravity

Example: Landing pages, integrations and software

EP-05

Coordination

Model

**Gemini 4 Neon when judgement is needed**

Harness

Antigravity CLI + work routing service

Fallback candidate

Not yet selected

Example: Complex work routing and exception handling

EP-06

Deterministic operations

Model

**No AI model**

Harness

GoHighLevel workflows / ordinary software

Fallback candidate

Alternative software implementation

Example: Collect metrics, send approved messages, update status

These profiles are starting configurations for testing, not proven winners.

OpenAI currently documents Astra for difficult reasoning and Sol for more routine work. Anthropic documents Fable 5.2 for demanding reasoning and Opus 5.5 for coding and knowledge work. Antigravity supports Neon and Opus 5.5 as selectable models, subject to plan availability.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://developers.openai.com\&sz=32)

OpenAI API+2



## **7. Brainstorm the model and harness for every craft**

I would begin with the following assignments. We should refine them together.

| #  | Craft                   | Model candidate                   | Harness candidate                |
| -- | ----------------------- | --------------------------------- | -------------------------------- |
|    | **Understand**          |                                   |                                  |
| 01 | Campaign context        | GPT-6.2 Astra                     | ChatGPT Work                     |
| 02 | Customer research       | GPT-6.2 Astra                     | ChatGPT Work                     |
| 03 | Market intelligence     | GPT-6.2 Astra                     | ChatGPT Work + web research      |
|    | **Design**              |                                   |                                  |
| 04 | Positioning             | GPT-6.2 Astra                     | ChatGPT Work                     |
| 05 | Offer design            | GPT-6.2 Astra                     | ChatGPT Work + calculation tools |
| 06 | Acquisition strategy    | GPT-6.2 Astra                     | ChatGPT Work                     |
| 07 | Conversion design       | GPT-6.2 Astra                     | ChatGPT Work                     |
|    | **Produce**             |                                   |                                  |
| 08 | Creative strategy       | GPT-6.2 Astra                     | ChatGPT Work                     |
| 09 | Copywriting             | GPT-6.2 Astra / Sol               | ChatGPT Work                     |
| 10 | Visual production       | Specialised generation models     | Multiple production harnesses    |
| 11 | Technical production    | Neon / Opus 5.5                   | Antigravity                      |
|    | **Operate**             |                                   |                                  |
| 12 | Distribution            | Software; Neon for exceptions     | Channel APIs / Antigravity       |
| 13 | Customer conversion     | To be investigated                | GoHighLevel                      |
|    | **Improve**             |                                   |                                  |
| 14 | Performance measurement | No model for routine calculations | Software / SQL / APIs            |
| 15 | Performance diagnosis   | GPT-6.2 Astra                     | ChatGPT Work + analysis tools    |
| 16 | Intervention design     | GPT-6.2 Astra                     | ChatGPT Work                     |
| 17 | Experiment evaluation   | GPT-6.2 Astra + statistical tools | ChatGPT Work                     |
|    | **Learn**               |                                   |                                  |
| 18 | Knowledge curation      | GPT-6.2 Sol / Astra               | ChatGPT Work                     |

For the automated version, we would test the corresponding API or programmatic harness.

For reasoning-intensive work, Fable 5.2 remains your preferred fallback. For production and engineering work, Opus 5.5 remains an important alternative where it has access to the necessary tools.

## **8. Break creative production into individual crafts**

![02 creative pipeline](visuals/02-creative-pipeline.svg)


This is an area where I would change our earlier design.

We should not treat visual production as one generic responsibility. Making an image, designing an advertisement and producing a video require different capabilities.

**Creative strategy**

GPT-6.2 Astra — ChatGPT WorkDecides what we want to communicate.

Copywriting

Image design

Video design

Text production

Reasoning model

Image production

Image model

Video production

Video model / editor

**Quality review**

Check the materials against the creative brief.

**Approved advertising assets**

### **Proposed creative production workstations**

| Workstation              | Model                     | Harness or tool                |
| ------------------------ | ------------------------- | ------------------------------ |
| Creative direction       | GPT-6.2 Astra / Fable 5.2 | ChatGPT Work / Claude          |
| Copywriting              | GPT-6.2 Astra / Opus 5.5  | ChatGPT Work / Claude          |
| Image generation         | GPT-Image-2.6 Sunburst    | ChatGPT / Image API            |
| Image alternatives       | Nano Banana 2             | Antigravity image tool         |
| Image variations         | GPT-Image-2.6 Flare       | Image API                      |
| Graphic layout           | GPT-6.2 / Neon            | Design tools / coded templates |
| Video concept and script | GPT-6.2 Astra             | ChatGPT Work                   |
| Video generation         | Specialised video model   | To be evaluated                |
| Video editing            | Software / Neon           | Editing tools / FFmpeg         |
| Creative quality review  | GPT-6.2 Astra / Fable 5.2 | Vision-enabled harness         |

OpenAI documents GPT-Image-2.6 Sunburst for detailed image work and Flare for faster variations. Antigravity documents Nano Banana 2 as its image generation model.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://developers.openai.com\&sz=32)

OpenAI API+1



### **Example: Making a Christmas camp advertisement**

[STEM Education: Building Critical Thinkers](https://images.openai.com/static-rsc-4/TDNYRXGvBxRd2GVBGOq0hQ3jtt0FjsNTfX1vYip0_BSmWHxNA5s7zYQBedtUHqw6XYalaK9w_uFGQWTh5Afzo6RxoUsfDZn26m6M8ZxGI3097mioo6SpbT16M9eZWaUZADD42vFd3nu1a0rNq3ehQoqF_QLoA9cpypaC2w8dFm0?purpose=inline)

**1. Creative direction**

GPT-6.2 Astra

Decide what the image must communicate to parents.

[Robobloq Q-Scout STEM Projects for Kids Ages 8-12, Maroc | Ubuy](https://images.openai.com/static-rsc-4/vHVwXiib4EEGu3wDKr9LvJzq7RYKV0yO-WVMuZWnRW0D0ZoeWGAtdQ4pbcrBIByTFDpHHPWHXOuCh6_hUfPZSI4ksrpA1fzz2MUCU3OZ0NKRd2wbu0GcpW4zdr3jgc7uDCkNQnMikfJgEbpKUVb7XpzKj0YiGkYTVF3Niyg36Jw?purpose=inline)

**2. Image generation**

GPT-Image / Nano Banana

Make images that meet the creative brief.

[Young Engineers Summer Holiday Camp 2026  Tickets, Various Locations (Coolbinia, Osborne, West Balcatta & North Beach) | TryBooking Australia](https://images.openai.com/static-rsc-4/PkzhC3LiuKm5bFg-RKlYEHQOIZMxuyYllXIAYfixrYM8Cja3eNqDiYBok6HOeAmAO7X0LIbs8rjMLHkcTCMaBE7C1Sew62lJLqGncxC8nnrIyFSLJb7CgHDk1ESRFUNFe0zXo5Y6eMb0Any5ujH4RlhuWwEKZ0M6cJX6GQyDlb0?purpose=inline)

**3. Graphic composition**

Design software or coded templates

Add the approved logo, dates, price and booking message.

**4. Quality review**\
Check the facts, brand, image quality and advertising requirements.

Visual references for the types of work, not actual RoboThink advertisements.

I would favour using genuine RoboThink photographs and videos wherever appropriate. AI-generated images should not falsely represent actual facilities, instructors or customer experiences.

# **Track C — Build the execution system**

## **9. Where does the coordinator physically run?**

![02 coordinator runtime](visuals/02-coordinator-runtime.svg)


I would not make a permanent Antigravity conversation responsible for running the business.

Instead, we build a small coordination service. Neon helps build it and handles exceptions that require reasoning.

**ClickUp**

A new work card becomes ready.

### **Coordination service**

Ordinary software runs continuously.

Read work cards

Check dependencies

Select execution profile

Prevent duplicate work

Track execution

Handle errors

**Neon**

Used when coordination requires judgement.

OpenAI runtime

Antigravity CLI

Claude runtime

**Results returned to ClickUp**

This service can initially be a small Python or TypeScript application.

We can use existing managed infrastructure to run it. We do not need to build a large application with its own user interface.

ClickUp remains the user interface.

## **10. Define a standard way to give work to any harness**

Every execution system receives the same basic work package.

### **Standard work package**

![02 work package](visuals/02-work-package.svg)


Work ID

CA-024

Campaign

Christmas camp

Craft specification

Performance diagnosis v1.0

Objective

Establish why booking conversion is low

Context

Campaign brief and historical results

Inputs

Advertising and CRM records

Required output

Evidence-based diagnosis

Permissions

Read-only business access

Acceptance criteria

Evidence, uncertainty and conclusions

It also returns a standard result package.

### **Standard result package**

![02 result package](visuals/02-result-package.svg)


Execution status

Completed / Failed / Blocked

Output

Link to diagnostic report

Evidence

References to source records

Model used

Actual model identifier

Harness used

Actual execution environment

Missing information

Any unresolved requirements

Suggested next work

Design follow-up intervention

Usage

Execution time and cost

This is what makes models and harnesses interchangeable.

The coordinator does not need to understand the internal working of every AI system. It needs to know how to send it work and receive a usable result.

# **11. How we decide which model and harness are best**

![02 model comparison](visuals/02-model-comparison.svg)


I would not make these decisions based entirely on model reputation.

We should run the same real RoboThink work through different combinations.

For example, compare three ways to produce a customer acquisition strategy.

**Same campaign brief**

Same instructions, evidence and acceptance criteria

GPT-6.2

ChatGPT Work

GPT-6.2

Agents API

Fable 5.2

Claude runtime

**Independent evaluation**

Which combination produces the most useful work?

The comparison between the first two is particularly valuable. It helps us establish how much the harness contributes when the model remains the same.

### **What we measure**

| Evaluation criterion | What we want to establish                          |
| -------------------- | -------------------------------------------------- |
| Quality              | Does the output meet the craft's requirements?     |
| Accuracy             | Are its factual claims supported?                  |
| Context usage        | Does it correctly use RoboThink information?       |
| Tool capability      | Can it complete the necessary actions?             |
| Reliability          | Does it work repeatedly without manual correction? |
| Automation           | Can the coordinator start and monitor it?          |
| Security             | Can we restrict access appropriately?              |
| Cost                 | What does each accepted work product cost?         |
| Speed                | How long does acceptable work take?                |

Quality and reliability should come before token cost.

A cheap model that produces work Nitin must repeatedly correct is not necessarily cheaper.

# **12. Implementation roadmap**

I would run the following engineering workstreams concurrently rather than force the whole project into a strictly sequential process.

### **Proposed six-week implementation**

![02 roadmap](visuals/02-roadmap.svg)


Planning estimate, not a committed delivery schedule.

| Period | Work                                                    | Required result                                   |
| ------ | ------------------------------------------------------- | ------------------------------------------------- |
| Week 1 | ClickUp configuration, campaign register, harness tests | Physical room and initial technical feasibility   |
| Week 2 | Business context, CRM integration, craft contracts      | Specialists can access the correct information    |
| Week 3 | Strategy, production and operating workflows            | Campaign work moves through the board             |
| Week 4 | Coordinator, event handling and output verification     | Work can be dispatched and results returned       |
| Week 5 | Multiple campaigns, optimisation and exception handling | Concurrent campaigns operate coherently           |
| Week 6 | Reliability, permissions and quality testing            | Acceptance or a documented list of remaining gaps |

We should use actual campaigns throughout. We should not wait until the sixth week to introduce real business work.

The schedule depends on account access, technical capabilities, data quality and available engineering resources.

## **13. Implementation backlog**

These are the initial engineering packages I would put into a separate implementation workboard.

## **Implementation checklist**

0/28

**Physical room**

Configure ClickUp Space and common workboard

Create campaign and craft registers

Create work card templates and status rules

Create Nitin's decision and portfolio views

**Business data**

Connect ClickUp API

Connect GoHighLevel API or MCP

Connect advertising performance data

Identify authoritative booking and payment records

Establish asset storage and shared knowledge

**Craft development**

Define the full craft register

Define inputs, outputs and acceptance criteria

Create versioned craft instructions

Develop evaluation examples from actual RoboThink campaigns

**Execution infrastructure**

Test Antigravity CLI with Neon and Opus

Test OpenAI programmatic agent execution

Test Fable through a compatible Claude runtime

Test GPT Image and Nano Banana production

Implement standard work and result packages

**Coordination**

Build work routing service

Implement campaign blueprints

Implement dependency checking and work generation

Implement retries and duplicate prevention

Implement approvals, permissions and audit records

**Business validation**

Run multiple real acquisition campaigns

Test creative production and deployment

Test customer conversion operations

Test diagnosis and intervention evaluation

Test campaign closure and knowledge retention

&#x20;Copy implementation backlog

# **14. Brainstorming register: model and harness selections**

We should now treat every execution configuration as a decision to make.

I have prefilled this register using your existing preferences and the additional specialised models we have identified. You can change any combination.

## **Model and harness selection workshop**

![02 selection workshop](visuals/02-selection-workshop.svg)


25 work types · Provisional assignmentsChoose a work type11. Image generation

## **Image generation**

Primary model

Primary harness

Alternative configuration

Nano Banana 2 / Antigravity

Previous

11 of 25

Next

Review all assignments Copy register

## **15. What I would investigate first**

There are five technical investigations that will materially affect our implementation decisions.

| Investigation            | Why it matters                                                                        |
| ------------------------ | ------------------------------------------------------------------------------------- |
| Antigravity CLI          | Can Neon reliably receive and coordinate external work?                               |
| OpenAI Agents API        | Can it reproduce the quality you experience in ChatGPT Work?                          |
| Claude execution harness | Can Fable and Opus receive work automatically and return structured results?          |
| Creative production      | Which image and video model combinations produce acceptable RoboThink advertisements? |
| ClickUp–GHL integration  | Can the room reliably observe the business and perform authorised actions?            |

I would particularly prioritise the second investigation.

Your preference for ChatGPT is based on your experience of the complete ChatGPT product. We should not assume that calling the underlying GPT model through an API will deliver identical results.

The harness, available tools, instructions and context management may all contribute to the quality you experience.

## **16. Decisions I would not lock in yet**

The main architecture is established. The following decisions remain open:

- The final programmatic harness for each reasoning craft.
- The best image and video generation models.
- The customer-facing conversation model, if one is needed.
- The exact infrastructure for the coordination service.
- Independent quality verification for each craft.
- Data protection and permission requirements for customer information.

No live integration or model benchmark has been executed in Nitin's accounts. The documented platform capabilities establish technical possibilities, not successful implementation.

My recommended next investigation is a **model–harness comparison using real RoboThink work**, while the ClickUp room is being configured.

We should build the room around stable craft responsibilities and standard work products. Then we can change models, harnesses and tools whenever we find something better, without rebuilding the room itself.








