# Craft 18 — Distribution (Paid & Organic Campaign Staging)

- **Craft ID:** `18`
- **Version:** `1.0.0`
- **Primary Harness / Model:** `Muse` *(validate direct ClickUp connector)*
- **Approved Fallback:** `Codex` · `Astra 6.2 High` *(test before production use)*
- **Upstream Dependencies:** Accepted Craft `07` (Acquisition strategy), Craft `10` (Copywriting), Craft `11–13` (Static creatives), Craft `16` (Reels video), Craft `17` (Tracking/landing verification), AND explicit Owner Approval in `Decision & Approval Register`

## Purpose

Translate accepted campaign strategy, verified creatives, and Owner-approved budgets into cleanly structured, **`PAUSED` / `DRAFT`** Meta Ads campaigns (or authorised channel launches) with exact postcode geo-targeting, brand firewall exclusions, and zero unapproved live spend.

## Professional Procedure

1. **Verify Hard Gate — Commercial Approval First:** Before ANY Meta Ads upload, campaign creation, budget edit, or status flip from `PAUSED -> ACTIVE`, confirm explicit Owner approval (`approved_by == "owner"`) is recorded in ClickUp `Decision & Approval Register` AND confirm no `TEST BASE` hold is active. If unapproved, STOP and return `status = "Approval Required"` (`Needs Attention`).
2. **Verify Authorised Ad Account & Page Pairing:** Confirm the exact permitted Meta Ad Account, Facebook Page, and Instagram Account from private operator config. Hard-refuse any unauthorised or unsettled ad account.
3. **Stage Strictly `PAUSED` First:** Create campaign, geo-targeted ad sets (`km` radius around verified venue postcodes), UTM-tagged links (`robothink.co.uk`), and accepted creative assets strictly in `PAUSED` state. Verify every creative matches exact accepted filenames from Craft `25`.
4. **Apply Brand Firewall & Urgency Rotation:** Confirm negative sibling brand keywords, active-member exclusions (for `creative IQ`), and exact urgency stage scheduling (`Stages 1–4`).
5. **Reconcile Uncertain API Writes Immediately:** If any Meta Ads API write times out or returns a `5xx`, STOP immediately without blind retries and return `status = "Needs Attention"` so an operator verifies whether the remote object was created before any retry.
6. **Submit Draft Record for Launch Gate:** Post exact campaign/ad-set/ad IDs (`PAUSED`), geo radii, daily cap, and preview links on ClickUp and await explicit Owner launch sign-off before setting `ACTIVE`.
