# Craft 09 — Input Contract

## Required Inputs

1. Accepted Campaign Context card (`02`): product format, brand key, seasonal Theme Kit name, exact event dates, full venue name(s) and full UK postcode(s), catchment radius, age range, capacity, and confirmed Ofsted Voluntary Register status per venue.
2. Accepted Offer & Pricing facts (`06`): standard price, early-bird price, exact early-bird cutoff date, sibling/member rates (if any), and landing URL (`robothink.co.uk/...`).
3. Accepted Customer Research (`03`) / Positioning (`05`): verified parent pain points, objections, and proof points (anonymised — zero PII).
4. Real asset inventory list: approved genuine RoboThink robot build photos and consented footage file references available for Crafts `11–16`.
5. Reference standards: [_shared/universal-contract.md](../_shared/universal-contract.md) and [_shared/uk-school-calendar-and-std01.md](../_shared/uk-school-calendar-and-std01.md).

## Missing-Information Behaviour

If ANY of the following is missing or unconfirmed, **STOP immediately**, do NOT guess, and return `status = "Blocked"` with exact gaps in `missing_information`:
- Brand key or host brand assignment
- Exact venue postcode(s) or event dates
- Confirmed venue Ofsted status (never assume registered; treat unverified venues as non-Ofsted)
- Approved pricing or early-bird cutoff date
- Real robot build photo references for static creatives
