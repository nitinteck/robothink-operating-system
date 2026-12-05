# Instinct and Muse — connector and trigger investigation

*5 December 2026 · Research, not a live integration test.*

> **User:** muse and instinct are still uncertain. instinct has its own inbuilt connecters to services. but not all services are captured.

Instinct and Muse are managed agents with their own runtime, tools, memory and permission systems. We do not control their execution environment in the same way as CLI harnesses.

| Capability | Instinct | Muse |
|---|---|---|
| Built-in connectors | Confirmed | Confirmed |
| Custom integrations | Third-party MCP integration reported; not vendor-confirmed for ClickUp | Custom API/CLI connectors officially supported; arbitrary remote MCP support requires testing |
| Browser | Confirmed | Confirmed |
| External trigger | Messaging supported; machine-originated instructions and authority unverified | Owner-verified email instructions officially supported; recurring tasks documented |
| Direct ClickUp integration | Not verified | Not verified |
| Runtime / model | Provider-managed | Provider-hosted VM / provider-managed model |

## 1. Instinct

Instinct's website, status page and December 1 privacy policy confirm messaging, WhatsApp, email, browser-based tasks, connected services and Google Workspace access. The connector settings are accessible in its app and at app.instinct.com/workspace. Instasent's own guide reports that Instinct can be given a remote MCP endpoint and complete an OAuth sign-in; this is third-party evidence, not proof of general MCP support or ClickUp compatibility.

First inspect the available connectors in the actual Instinct account. If ClickUp is not listed, ask Instinct whether it can connect to the official ClickUp MCP at https://mcp.clickup.com/mcp using OAuth. Do not paste a personal API token or password into chat. Test one synthetic task read and one authorised harmless comment; independently verify it in ClickUp. If it cannot connect directly, use the existing Hermes communication path and/or a supported Google Workspace connector for a short briefing or request. Do not introduce a new server. Keep Donna's personal context and the Chief of Staff's business context separate, including credentials and identities.

```mermaid
flowchart TD
    D["Donna — Instinct"] --> C["Chief of Staff — separate Instinct identity"]
    C <-.-> W["ClickUp — direct connector if verified"]
    C <--> H["Hermes / authorised communication channel"]
    H <--> W
    C <-.-> G["Google Workspace — candidate briefing/request channel"]
    G <-.-> H
```

WhatsApp and email are user-facing channels; whether authorised agent-originated requests can trigger Instinct automatically, and the necessary sender authentication, are unverified. Instinct's terms and messaging provider restrictions must be respected. A message from Donna or a relay does not constitute human approval.

## 2. Muse

Meta's help centre confirms user-created custom connectors, using API information and credentials stored in its secure credential store. Meta also describes a dedicated cloud VM, connector-specific permissions and a Sentinel permission authority. Do not assume direct generic MCP URL support: third-party accounts differ. Try the official ClickUp remote MCP first; if it cannot connect, ask Muse to create a narrowly scoped ClickUp REST API connector through its supported setup. No separate hosted MCP or gateway is necessary for this candidate. Prefer official existing connectors.

**Important discovery: Muse supports its own @muse.ai email address.** Its owner can verify an external email address that only they control, and send instructions from it without opening the Muse app. This is a documented inbound mechanism, not an arbitrary public agent API. Muse also supports recurring tasks. A scheduled read of assigned ClickUp work is a candidate alternative if the connector and schedule combination works. The owner-verified email route is for individual delegation, not bulk traffic; access must remain exclusive to the verified owner and not be shared with an autonomous dispatcher without a supported authorisation arrangement. Test permitted automation separately, respect confirmations.

```mermaid
flowchart TD
    N["ClickUp — ready Muse work card"] --> E["Authorised owner sends exact task reference from verified email"]
    E --> M["Muse — own email address"]
    M <-.-> C["ClickUp connector — MCP or custom API, to test"]
    M --> A["Meta Business Manager — draft ad / analyse"]
    A --> P["Native user approval for sensitive actions"]
    M -.-> C
```

Meta documents the Meta Business Manager connector, account data analysis and preparation of campaign changes. Actual publish/spend authority, exact permitted operations, and whether ClickUp result submission works need live testing. Native Muse confirmations must not be bypassed. Its small-business page currently lists US and Canada availability; UK account availability is a blocker to verify before adopting it for RoboThink UK.

## 3. Minimal integration tests

| Test | Instinct | Muse |
|---|---|---|
| Inspect connector list | Actual account | Actual account |
| Connect ClickUp directly | Try existing connector / official MCP if supported | Try existing connector / official MCP; supported custom API connector if needed |
| Read | Synthetic work card | Synthetic work card |
| Write | Harmless authorised comment with task ID | Harmless authorised comment with task ID |
| Trigger | Authorised message, verify sender and response | Owner-verified email, then test supported recurring task |
| Return | Direct ClickUp if verified; otherwise authorised Hermes relay | Direct ClickUp if verified; otherwise manually register result |

If read/write tests fail, a supported communication relay is sufficient initially. Use existing tools. No new gateway, shared database or replacement of selected harnesses. ChatGPT Work remains excluded. No real account access, integration, message, scheduled task or advertising action was performed.

## Sources

- [Instinct website](https://instinct.com/)
- [Instinct status](https://instinct.com/status)
- [Instinct privacy policy, December 1 2026](https://instinct.com/privacy-policy)
- [Instinct terms](https://instinct.com/terms)
- [Instasent's Instinct MCP guide — third-party evidence](https://www.instasent.com/en/ai/instinct/)
- [Meta: Muse custom connectors](https://www.meta.com/en-gb/help/superintelligence/1687253048996149/)
- [Muse cloud VM and connector security](https://muse.ai/blog/security-and-safety-for-ai-agents-our-approach-with-muse)
- [Muse email addresses and verified external senders](https://www.meta.com/help/superintelligence/1149305437517250/)
- [Muse scheduled tasks](https://www.meta.com/en-gb/help/superintelligence/1484325780075655/)
- [Muse for Small Business and availability](https://muse.ai/business)
- [Meta Business Manager setup](https://business-auth.facebook.com/business/learn/lessons/muse-business-setup)
- [Muse connector permission rules](https://platform.muse.ai/docs)

[Previous chapter](18-clickup-centred-implementation.md) · [Reading guide](README.md)
