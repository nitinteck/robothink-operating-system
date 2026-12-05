# Muse — native connectors and direct ClickUp integration

*5 December 2026 · Follow-up research, not a live integration test.*

> **User:** What about Muse?

Muse is more promising than Instinct from an integration perspective. Meta officially supports custom connectors in Muse, including connections to services outside its native catalogue. Credentials are stored in Muse's Secure Credentials Store. A direct ClickUp REST API connector is a candidate; no extra MCP server, Hermes relay or custom gateway is required by this design.

## 1. Native connectors

| Category | Available connectors (publicly documented examples) |
|---|---|
| Advertising and social | Facebook, Instagram, Threads |
| CRM | GoHighLevel |
| Project management | Asana, Notion |
| Communication | Slack, Gmail, Outlook |
| File storage | Box, Dropbox |
| Creative production | Canva, Figma |
| Software development | Lovable |
| Meetings | Zoom, Granola |
| Commerce | Shopify, Stripe |
| Accounting | QuickBooks |
| Marketing | Klaviyo |

GoHighLevel is especially relevant to RoboThink. Muse could potentially analyse both customer conversion and advertising information directly, subject to connector scopes and actual data access. Meta's business page names HighLevel and Facebook/Instagram business accounts. Exact Meta Ads operations need testing. The complete connector catalogue is in Muse Settings; ClickUp is not listed in Meta's published examples. This does not establish that ClickUp is absent from every account.

## 2. Direct integration candidate

```mermaid
flowchart TD
    M["Muse — provider-hosted harness / managed model"] <-->|Custom REST API connector to validate| C["ClickUp — common workboard"]
    M <-->|Native connector| G["GoHighLevel"]
    M <-->|Native business integration| A["Meta"]
```

ClickUp's API supports personal tokens and OAuth. Muse's custom connector feature could use this API. Prefer a dedicated least-privilege test identity and secure credential configuration; never paste broad workspace credentials into an ordinary chat or commit them to GitHub. OAuth compatibility and the actual supported connector setup must be checked in Muse. The direct API route does not depend on support for arbitrary MCP servers.

## 3. Triggering without another AI harness

| Route | Evidence and limitation |
|---|---|
| Muse native recurring task | Officially documented. Candidate: periodically inspect eligible work assigned to Muse in ClickUp. Test actual execution rather than reminders alone, schedule granularity and approvals. |
| Muse email | Officially documented inbound instructions from the verified owner's exclusive email account. Suitable for owner-initiated delegation; machine-originated automatic dispatch is not established. Do not share the owner's account with an autonomous dispatcher. |
| Browser interface | User-directed execution in Muse's web interface is supported. Automatic orchestration is untested and must respect provider terms and confirmations. |
| Direct external trigger API | Not established from public documentation. |

A recurring task plus a direct ClickUp connector is the simplest independent automated-execution candidate: Muse checks assigned work, reads the approved inputs, executes only permitted actions and registers the result. No other AI harness needs to mediate its communication. Neon can still create and coordinate work through ClickUp as already planned. Native scheduling is not evidence of reliable autonomous execution or permission to bypass confirmation.

## 4. Acceptance test

1. Inspect Settings > Connectors; determine whether ClickUp already exists.
2. If absent, request a supported custom ClickUp connector using https://developer.clickup.com/ and configure secure authentication through Muse's credential flow.
3. Read a single synthetic ClickUp task in a restricted test area. Verify the task identity.
4. Write one authorised test comment against the same task and verify it independently.
5. Configure a recurring task to read assigned test work, produce a harmless result, and register it for review. Confirm whether it actually executes and which permissions are required. Prevent repeat processing and never infer spend/publish authority from a work card alone.
6. Test native HighLevel and Meta business data access separately, initially read-only.

No live account test has been performed, no connection or scheduled task has been created, and no advertising action has been taken. Meta's business page still lists US/Canada availability; verify eligibility for the intended account. Exact supported scopes, model identity, schedule execution and connector authentication remain uncertain.

**Recommendation:** Test Muse's direct ClickUp custom connector before introducing any integration intermediary. If native scheduled execution works, use it for Muse's assigned work. If not, retain manual authorised initiation or investigate an explicitly supported trigger. Do not create a mandatory dependency on Hermes, another AI agent, or a custom server. ClickUp remains the proposed centre and ChatGPT Work remains excluded.

## Sources checked

- [Meta: Muse connectors and custom connectors](https://www.meta.com/en-gb/help/superintelligence/1687253048996149/)
- [Muse for Small Business — native business connectors and geography](https://muse.ai/business)
- [Muse email addresses and verified sender restrictions](https://www.meta.com/help/superintelligence/1149305437517250/)
- [Muse scheduled tasks](https://www.meta.com/pa-in/help/superintelligence/1484325780075655/)
- [Muse approvals](https://www.meta.com/en-gb/help/superintelligence/1385290430137537/)
- [ClickUp authentication](https://developer.clickup.com/docs/authentication)
- [ClickUp API](https://developer.clickup.com/docs/Getting%20Started)

[Previous chapter](21-instinct-native-connectors.md) · [Reading guide](README.md)
