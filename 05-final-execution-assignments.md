# Final execution assignments and revised executive architecture

*4 December 2026 · Conversation record. This chapter updates the provisional choices in earlier chapters; the original chapters are retained as historical explanations.*

## User's decisions

> Responsibility	Pending decision
> Neon coordinator	Production harness - antigravity
>
> Chief of Staff	Model and harness - instinct
> Executive intelligence	Model and harness - fable 5.2 on claude code or astra 6.2 high on chatgpt.com
> WhatsApp communication	Hermes or Dots, and underlying model - hermes will be sol 6.1 high or gemini neon
> Image generation	Actual image-generation model behind ChatGPT - chatgpt and codex use imagegen on their own. we do not need to specify the model
> Video generation	Specific video model through Higgsfield or Fal - we use cheaper models
> Distribution	Muse execution configuration - muse has its own underlying model.
> Performance measurement	Clarify the Muse fallback model and harness - gemini neon on antigravity

## Assistant's response

This completes the initial technology assignment for the room. We now have a clear separation between specialist intelligence, execution environments, communication and executive support.

## 1. Final assignment decisions

| Responsibility | Model | Harness / platform |
| --- | --- | --- |
| Room coordination | Gemini Neon | Antigravity |
| Chief of Staff | Provider-managed | Instinct |
| Executive intelligence | Fable 5.2 or Astra 6.2 High | Claude Code or ChatGPT.com, respectively |
| Human communication | Sol 6.1 High or Gemini Neon | Hermes |
| Image generation | Managed image-generation model | ChatGPT / Codex |
| Video generation | Lower-cost video models | Higgsfield / Fal |
| Distribution | Muse-managed model | Muse |
| Performance measurement — fallback | Gemini Neon | Antigravity |

For managed generation tools, we do not need to specify the underlying model unless there is a specific quality, cost or reproducibility requirement.

## 2. Revised executive architecture

This is particularly interesting because we are now using Instinct for two distinct responsibilities.

![Revised executive architecture](visuals/50-executive-architecture-assigned.svg)

Donna and the Chief of Staff use the same product, but they must have separate context, responsibilities, permissions and identities.

The Chief of Staff commissions executive intelligence work rather than relying exclusively on Instinct's internal intelligence.

## 3. Complete execution landscape

![Complete execution landscape](visuals/51-execution-landscape.svg)

## 4. What is fixed and what remains flexible?

| Fixed architectural decision | Flexible execution decision |
|---|---|
| ClickUp as the common workboard | Model upgrades |
| GoHighLevel as the CRM | Image-generation model |
| WhatsApp as the communication destination | Video-generation model |
| Hermes as the communication handler | Sol versus Neon for Hermes |
| Instinct as Chief of Staff | Fable versus Astra for executive intelligence |
| Antigravity for coordination | Coordination implementation details |
| Muse for distribution | Muse's internal model configuration |
| Humans for customer conversion | Supporting automation |

## 5. Our next major implementation challenge

We have now largely answered **who does the work**.

The next question is **how the work physically travels between these different harnesses**.

![Work travels between harnesses](visuals/52-harness-handoff.svg)

We need to establish this mechanism separately for ChatGPT.com, Claude Code, Antigravity, Muse, Instinct and Hermes.

That is the next engineering investigation. We should not assume that selecting a harness establishes its ability to receive and execute work automatically.

I have incorporated your decisions into our working architecture without independently changing your model selections. The live integrations, separate Instinct identities and phone-number communication still require validation.

The Google Sheet and GitHub repository have not yet been updated with these latest decisions.

---

*Archive note: the last sentence describes the status when the response was written. This commit records the decisions in GitHub; it does not edit the Google Sheet or establish live interoperability.*

## Current working register (consolidated reference added when archiving)

The following incorporates only the user's sheet entries and subsequent explicit corrections. The primary configurations are selected preferences, not evidence that automatic dispatch, tooling or account access works. A dash means no assignment supplied, rather than no capability. Model names are retained as supplied, without independent product verification.

| ID | Craft | Primary model / executor | Primary harness | Fallback model | Fallback harness | Notes / tools |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | Room coordination | Neon | Antigravity | — | — | — |
| 02 | Campaign context | Astra 6.2 High | ChatGPT.com | — | — | — |
| 03 | Customer research | Astra 6.2 High | ChatGPT.com | — | — | — |
| 04 | Market research | Astra 6.2 High | ChatGPT.com | — | — | — |
| 05 | Positioning | Astra 6.2 High | ChatGPT.com | — | — | — |
| 06 | Offer design | Astra 6.2 High | ChatGPT.com | — | — | — |
| 07 | Acquisition strategy | Astra 6.2 High | ChatGPT.com | — | — | — |
| 08 | Conversion design | Astra 6.2 High | ChatGPT.com | — | — | — |
| 09 | Creative strategy | Astra 6.2 High | ChatGPT.com | — | — | — |
| 10 | Copywriting | Astra 6.2 High | ChatGPT.com | — | — | — |
| 11 | Image generation | Astra 6.2 High | ChatGPT.com | — | — | Managed image generation; exact image model not specified. ChatGPT / Codex use their own image-generation capability. |
| 12 | Image variations | Astra 6.2 High | ChatGPT.com | — | — | Managed image generation; exact image model not specified. ChatGPT / Codex use their own image-generation capability. |
| 13 | Graphic layout | Astra 6.2 High | ChatGPT.com | — | — | — |
| 14 | Video scripting | Opus 5.5 | Claude Code | — | — | — |
| 15 | Video generation | Opus 5.5 | Claude Code | — | — | Higgsfield or Fal; use lower-cost video models. |
| 16 | Video editing | Opus 5.5 | Claude Code | — | — | — |
| 17 | Technical production | Neon | Antigravity | — | — | — |
| 18 | Distribution | Muse-managed (unverified) | Muse | Astra 6.2 High | Codex | — |
| 19 | Customer conversion | Human | — | — | — | GoHighLevel as proposed operating interface; human conversion. |
| 20 | Performance measurement | Fable 5.2 | Claude Code | Gemini Neon | Antigravity | — |
| 21 | Performance diagnosis | Fable 5.2 | Claude Code | — | — | — |
| 22 | Intervention design | Fable 5.2 | Claude Code | — | — | — |
| 23 | Experiment evaluation | Fable 5.2 | Claude Code | — | — | — |
| 24 | Knowledge curation | Astra 6.2 High | ChatGPT.com | — | — | — |
| 25 | Quality verification | Neon | Antigravity | Astra 6.2 High | Codex | — |

### Executive and communication responsibilities

| Responsibility | Model | Harness / destination |
|---|---|---|
| Donna — personal assistant | Provider-managed; unverified | Instinct |
| Chief of Staff | Provider-managed; unverified | Separate Instinct identity and dedicated WhatsApp number |
| Executive intelligence | Fable 5.2 or Astra 6.2 High | Claude Code or ChatGPT.com, respectively |
| WhatsApp communication | Sol 6.1 High or Gemini Neon | Hermes; WhatsApp |

**Open validation:** the separate Instinct identities, dedicated phone number, communication permissions, choice between alternative executive and Hermes models, automatic dispatch, and cost/quality selection for video generation all remain to be tested. No live integration was performed in this turn.

[Previous: Sheet readback](04-sheet-assignment-readback.md) · [Reading guide](README.md)
