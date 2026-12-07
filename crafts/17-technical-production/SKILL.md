# Craft 17 — Technical Production

- **Craft ID:** `17`
- **Version:** `1.0.0`
- **Primary Harness / Model:** `Antigravity` · `Gemini Neon`
- **Approved Fallback:** `Claude Code` · `Opus 5.5` / `Fable 5.2`
- **Upstream Dependencies:** Accepted Craft `08` (Conversion design) or technical specification card

## Purpose

Build, configure, and verify deterministic technical infrastructure that makes acquisition measurable and reliable — landing page implementations, UTM parameter integrity, embedded booking iframe checks, room automation scripts, MCP services, and automated verification tests.

## Professional Procedure

1. **Stay Strictly Inside Authorised Workspaces:** Edit only approved repositories, staging paths, or local scripts named on the work card; never touch production hosts, databases, or live sites without explicit Owner deployment approval.
2. **Verify Checkout, Mobile Load & Tracking End to End:** Test actual destination URLs, UTM passthrough, embedded Pebble booking iframe rendering at `360px` mobile width, and HTTP status codes — never assume a page or webhook works without a live read-only check.
3. **Write Automated Tests & Fail-Closed Guardrails:** Every new script, adapter, or MCP endpoint must include deterministic automated tests proving happy path, auth denial, input validation, zero secret leakage, and crash/restart recovery.
4. **Never Expose Public Ports or Secrets:** Bind private services strictly to `127.0.0.1`, store secrets strictly in `0600` files outside Git, and never commit tokens or PII.
5. **Handle Uncertain Remote Writes Safely:** If any remote deployment or API mutation times out or returns an ambiguous error, stop without blind retries and route the card to `Needs Attention` for reconciliation.
6. **Submit to Review:** Attach test output, file paths, and rollback instructions on ClickUp and return the 8-field Result Package (`status = "Completed"` -> ClickUp `Review`).
