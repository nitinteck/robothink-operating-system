# Craft 20 — Input Contract

## Required Inputs

1. Accepted Craft `02` Campaign Context (dates, capacity, budget ceiling, target CPA) & campaign blueprint metric definitions.
2. Read-only Meta Ads insights export/query for authorised ad account ONLY (never hard-denied accounts).
3. Read-only anonymised GoHighLevel pipeline aggregates for authorised venue ONLY.
4. Read-only authoritative booking & payment ledger totals (`Booked`, `Paid`, `Refunded`).

## Missing-Information Behaviour

If ANY of the three data sources (ad spend, CRM enquiries, or payment ledger) is unavailable or stale, **DO NOT fabricate CAC or ROAS** — report the exact missing source in `missing_information` and return `status = "Blocked"` (or deliver partial verified facts explicitly marked `INCOMPLETE — PAYMENT DATA PENDING`).
