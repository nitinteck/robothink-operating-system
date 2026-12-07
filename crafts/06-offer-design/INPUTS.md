# Craft 06 — Input Contract

## Required Inputs

1. Accepted Craft `02` Campaign Context (seat capacity, approved baseline prices, event dates, Ofsted confirmation per venue).
2. Accepted Craft `04` Market Research (local competitor pricing benchmarks) and Craft `05` Positioning.
3. Any existing Owner pricing/discount boundaries or member-rate policies.

## Missing-Information Behaviour

If baseline seat capacity, dates, or approved baseline pricing are missing, return `status = "Blocked"`. Never invent unauthorised discounts or publish unapproved coupon codes.
