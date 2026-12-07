# Craft 02 — Campaign Context

- **Craft ID:** `02`
- **Version:** `1.0.0`
- **Primary Harness / Model:** `ChatGPT.com` (Ordinary Browser) · `Astra 6.2 High`
- **Approved Fallback:** None
- **Upstream Dependencies:** Owner commercial brief / UK school calendar campaign trigger

## Purpose

Assemble the single verified **Campaign Source-of-Truth Record** before any research, copy, creative, or distribution work begins, locking brand format, seasonal Theme Kit, exact venue postcodes, dates, capacity, pricing, Ofsted eligibility, and commercial boundaries.

## Professional Procedure

1. **Lock Brand Format & Theme Kit:** Assign the exact canonical brand key (`robothink`, `creative_iq`, `stem_club`, `holiday_camps_robothink`, `holiday_camps_creative_iq`) and — for Holiday Camps — exact seasonal Theme Kit (`Half-Term Hackathon`, `Egg-gineering`, `Bug Bots`, `Summer Launch Lab`, `Fright Flight Club`, `Sleigh Engineers`).
2. **Verify Practical Commercial Facts:** Capture exact event dates, daily times, venue full name(s), full UK postcode(s), catchment radius (`km`), seat capacity, target seat fill %, standard pricing, early-bird price & exact cutoff date, and approved ad budget ceiling (or `TEST BASE` hold flag).
3. **Confirm Ofsted Voluntary Register Status Per Venue:** Explicitly tag `venue_ofsted_registered: true|false` per venue. Never assume Ofsted registration; document the ages `5–14` vs age-`4` normal paid booking rule explicitly.
4. **Lock Destination & Booking Channel Rules:** Record the public `robothink.co.uk` (or `creative IQ`) landing URL and internal booking system link while enforcing the rule that public ads NEVER advertise `"Pebble"`.
5. **Audit Available Real Media Assets:** List verified genuine RoboThink robot build photos and consented footage folders available for Crafts `11–16`.
6. **Block Cleanly on Gaps:** If ANY mandatory commercial fact (dates, postcode, price, Ofsted status) is unconfirmed, return `status = "Blocked"` with exact questions for the Owner rather than inventing placeholders.
