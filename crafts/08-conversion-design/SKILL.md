# Craft 08 — Conversion Design

- **Craft ID:** `08`
- **Version:** `1.0.0`
- **Primary Harness / Model:** `ChatGPT.com` (Ordinary Browser) · `Astra 6.2 High`
- **Approved Fallback:** None
- **Upstream Dependencies:** Accepted Craft `06` (Offer design) and Craft `07` (Acquisition strategy)

## Purpose

Architect the frictionless parent conversion path from ad click to cleared booking payment — covering landing page wireframe, mobile above-the-fold qualification, embedded booking iframe experience, GoHighLevel lead-form fields, automated acknowledgement, and human follow-up handoff (`Craft 19`).

## Professional Procedure

1. **Map End-to-End Parent Flow (`Mobile-First 360px`):** Trace every tap from Meta Feed/Reels ad -> `robothink.co.uk` landing page (or qualified Instant Lead Form) -> embedded Pebble booking iframe (branded cleanly as RoboThink checkout — never advertised as Pebble in ads) -> confirmation -> payment clearance.
2. **Design Above-the-Fold Landing Qualification:** Ensure a parent landing on mobile sees exact venue + full postcode, dates, ages (`4–14` ad / website clarity + Ofsted ages `5–14` vs age `4` rule), price, real build photo, and primary `BOOK NOW` CTA without scrolling.
3. **Qualify Lead Forms Against Out-of-Area Waste:** When using Meta Lead Forms or enquiry forms, include an explicit venue/commute confirmation question (*"Can your child travel to Stanmore HA7 4AL on 15–17 Feb?"*) plus child age band so unqualified leads self-filter before reaching the human team.
4. **Specify GoHighLevel & Human Conversion SLA (`Craft 19`):** Define exact pipeline stages (`New Enquiry -> Contacted -> Link Sent -> Booked -> Paid -> Lost`), instant acknowledgement text (zero PII in logs), `< 24h` human follow-up SLA, and childcare voucher payment guidance.
5. **Define Technical QA & UTM Tracking Spec (`Craft 17` Handoff):** Specify exact UTM parameters (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`), mobile load check, and broken-checkout verification checklist.
6. **Submit to Review:** Save Conversion Design Spec to Drive and submit the 8-field Result Package (`status = "Completed"` -> ClickUp `Review`).
