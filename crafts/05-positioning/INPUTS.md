# Craft 05 — Input Contract

## Required Inputs

1. Accepted Craft `02` Campaign Context (brand key, venue format, theme kit, Ofsted status).
2. Accepted Craft `03` Customer Research (anonymised parent/school insights) and Craft `04` Market Research (local competitors).
3. October 2026 Brand Book guardrails ([_shared/universal-contract.md](../_shared/universal-contract.md)).

## Missing-Information Behaviour

If brand key, venue format (dedicated centre vs local school hall vs partner primary school), or upstream research is missing, return `status = "Blocked"`. Never guess whether a venue belongs under `RoboThink` or `creative IQ`.
