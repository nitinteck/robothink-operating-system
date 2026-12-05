# Instinct native connectors — avoid a Hermes dependency

*5 December 2026 · User objection and public-source research.*

> **User:** Nah, this doesn't work. Creates additional dependencies. If I ever don't want to use Hermes, then what? Research Instinct and see which connectors they have.

**Design constraint:** Instinct must not depend on Hermes as a mandatory intermediary. Preserve the replaceability of harnesses. The Hermes bridge proposed in chapter 20 is not selected. Instinct's lack of MCP was directly reported by the user in chapter 20 and remains a constraint.

## 1. Connector inventory

Instinct has not published a comprehensive public connector catalogue that we could verify. The public policy names Google Workspace and describes browser interaction. An October account walkthrough and screenshots, a December 1 user report and November 30 Reddit reports provide evidence for other connectors. These do not prove availability or read/write scopes in the target account.

| Service | Evidence | Relevance |
|---|---|---|
| Google Workspace | Vendor-documented | Very high |
| Outlook | Reported by users | Medium |
| Slack | Reported by users | Very high |
| Linear | Reported by users | Very high |
| Notion | Reported by users | High |
| GitHub | Reported by users | Very high |
| Granola | Observed in October account | Low |
| Spotify | Reported December 1 | None |
| 1Password | Reported December 1 | Credential management |
| Stripe Link | Reported by users | Low |
| Shop Pay | Observed in October account | Low |
| ClickUp | Not established | Very high |
| Custom MCP | Not supported, per user confirmation | — |

Google Workspace has historically listed Gmail, Calendar, Drive, Docs, Sheets, Slides and Tasks. Verify individual operations in the actual account. WhatsApp/iMessage are communication surfaces, not equivalent to a general connector. Telegram was reported by a user on December 2 but is not independently vendor-confirmed.

## 2. Native service-to-service integration, not an agent relay

| Option | Implementation | Assessment |
|---|---|---|
| Direct ClickUp | Native connector if offered later, or Instinct's supported browser interaction with approved access | Best if reliably supported; account-specific |
| Slack | Instinct posts to a dedicated intake channel; native ClickUp Slack Automation creates a task; ClickUp posts status/results to a separate channel | Strongest candidate for automated intake if Slack read/write works and plan permits |
| Email | Instinct sends email to ClickUp's list address; ClickUp sends an email from task / email automation | Lowest setup for human-authorised low-volume delegation; ClickUp explicitly does not support automated email-to-task creation, recommends API for large-volume integration |
| Google Drive / Sheets | Shared context or result files; ClickUp links to those files | Good for briefing/artifact exchange, not a direct automatic workboard sync |
| GitHub | Shared documents, repo artifacts; native ClickUp GitHub integration links engineering activity | Useful for craft knowledge and records, not a generic two-way task bus |
| Linear | Potential alternative workboard because Instinct reportedly has a connector | Investigate only if ClickUp cannot meet core needs; do not add a second workboard or change the selected centre without agreement |
| Notion | Shared knowledge | Avoid another operational system merely to bridge one harness |

## 3. Recommended native Slack route

```mermaid
flowchart LR
 I["Instinct"] --> S["Slack — dedicated request channel"]
 S --> A["ClickUp native Slack automation"]
 A --> C["ClickUp — authoritative workboard"]
 C --> B["ClickUp native outbound notification"]
 B --> R["Slack — separate results channel"]
 R --> I
```

ClickUp documents a Slack Message posted trigger, optional inclusion of bot messages, and Create task action. Native outbound Slack actions support messages with dynamic ClickUp fields. Integration automations require Business plan or above. Use separate private intake and results channels, narrowly scoped access, unique request references, and review for accepted/authorised work. No custom server or mandatory Hermes process. Avoid claiming exactly-once or bidirectional task-state synchronization; verify that Instinct can actually post/read and retrieve relevant results, and distinguish reading Slack from automatically waking Instinct.

Email is the lower-configuration alternative for occasional, authorised messages. A ClickUp list address creates a task from an email; task addresses receive comments; Email ClickApp supports outbound and threaded replies. ClickUp explicitly does not support automating the email-to-task feature, so do not adopt it as an unattended automated intake pipeline. Treat private intake addresses as sensitive, not as proof of sender identity or spending authority.

## 4. Account-level acceptance test

Open Instinct Settings > Connectors or https://app.instinct.com/workspace. Confirm available Google Workspace, Slack, GitHub, Linear and Notion connections and exact operations. For Slack, use an approved test channel, one synthetic request, a native ClickUp task-creation rule if the plan permits, one status/result message, and a readback. Confirm no duplicate or feedback loop, account scopes, and whether Instinct must be manually prompted to read the response. No real customer data or publishing authority. No Hermes required for the proposed test.

**Recommendation:** Keep ClickUp as the workboard. Try direct supported browser access or the native Slack route first, with email for occasional manual delegation and Drive for artifacts. Do not make another reasoning agent an obligatory transport. The user has not yet selected Slack or changed the workboard.

## Sources

- [Instinct privacy policy](https://instinct.com/privacy-policy) — vendor; connector settings and browser interaction.
- [October account walkthrough](https://eliotprince.com/blog/instinct-ai-personal-assistant)
- [October account screenshot report](https://zoopa.es/en/geo-ai-visibility/instinct-ai-agent-permission-contract/)
- [December 1 user connector report](https://proprietorsguide.com/connectors/github/)
- [November 30 user discussion](https://www.reddit.com/r/Instinctai/comments/1y9e329/what_apps_can_i_link_instinct_to/)
- [Historical Google Workspace inventory](https://www.textanai.com/blog/instinct-ai-integrations)
- [ClickUp Slack Automations](https://help.clickup.com/hc/en-us/articles/33507760297495-Slack-Automations)
- [ClickUp Slack task creation](https://help.clickup.com/hc/en-us/articles/6304996919447-Create-and-edit-tasks-from-Slack)
- [ClickUp email-to-task limitations](https://help.clickup.com/hc/en-us/articles/6309707288599-Create-tasks-and-comments-via-email)
- [ClickUp Email ClickApp](https://help.clickup.com/hc/en-us/articles/6303747270807-Use-Email-in-ClickUp)
- [ClickUp email automations](https://help.clickup.com/hc/en-us/articles/6312083386903-Create-an-email-Automation)
- [ClickUp GitHub integration](https://help.clickup.com/hc/en-us/articles/6305771568791-GitHub-integration)

No live account or connector test performed. The signed-in Instinct connector page was inaccessible via public research. Third-party connector reports are not vendor guarantees. No new infrastructure or changes to ClickUp, Instinct, Hermes or model selection were made. ChatGPT Work remains excluded.

[Previous chapter](20-instinct-no-mcp.md) · [Reading guide](README.md)
