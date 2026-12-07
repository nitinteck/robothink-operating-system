# Craft 10 — Input Contract

## Required Inputs

1. Accepted Craft `09` Creative Strategy Brief (angles, 4 urgency stages, venue postcodes, dates, pricing, CTA URL).
2. Brand key (`robothink`, `creative_iq`, `stem_club`, `holiday_camps_robothink`, `holiday_camps_creative_iq`) and optional `stem_register` (`trusted_partner` vs `club_captain`).
3. Venue Ofsted confirmation boolean (`venue_ofsted_registered: true|false`).
4. Deterministic Brand Book ruleset (`scripts/room/brand_rules.py` / [_shared/universal-contract.md](../_shared/universal-contract.md)).

## Missing-Information Behaviour

If dates, venue postcode, pricing, early-bird deadline, or Ofsted registration status is missing, return `status = "Blocked"` with exact `missing_information`. Never write placeholder prices (`£XX`) or guess Ofsted eligibility.
