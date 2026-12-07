# Craft 14 — Input Contract

## Required Inputs

1. Accepted Craft `09` Creative Strategy Brief & Craft `10` Ad Copy Pack.
2. Verified inventory of consented, watermark-free, face-free (or explicitly consented) raw RoboThink video clips with durations.
3. Exact venue name(s), full postcodes, dates, pricing, urgency stage, and confirmed Ofsted status.

## Missing-Information Behaviour

If dates, venue postcodes, pricing, or genuine source footage inventory are missing, return `status = "Blocked"` with exact `missing_information`. Never script fake testimonials or unverified venue claims.
