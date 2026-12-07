# Craft 20 — Performance Measurement

- **Craft ID:** `20`
- **Version:** `1.0.0`
- **Primary Harness / Model:** `Claude Code` · `Fable 5.2`
- **Approved Fallback:** `Antigravity` · `Gemini Neon` *(test before production use)*
- **Upstream Dependencies:** Active/completed Craft `18` distribution + Craft `19` CRM records + authoritative booking/payment ledger

## Purpose

Produce one reconciled, decision-grade truth table combining Meta Ads spend & delivery, GoHighLevel enquiry & conversion stages, and authoritative cleared bookings/payments/refunds — strictly enforcing **never treat ad-platform pixel estimates as cash**.

## Professional Procedure

1. **Pull From Three Independent Sources (Read-Only):**
   - **Ad Platform (Meta Ads):** Impressions, reach, link clicks, CTR, CPC, leads reported, total spend (GBP) strictly within authorised ad account & campaign dates.
   - **CRM (GoHighLevel):** Total enquiries, in-catchment vs out-of-catchment counts, contact speed, pipeline stage counts (anonymised aggregates only).
   - **Authoritative Booking & Payment Ledger:** Confirmed `Booked` seats, cleared `Paid` transactions (card + reconciled childcare vouchers), `Cancelled / Refunded` reversals, and `Net Revenue (GBP)`.
2. **Apply Exact Blueprint Definitions (`Task 6.11`):** Compute `Net Paid Bookings = Paid - Refunded`, `True Cost Per Paid Booking = Ad Spend / Net Paid Bookings`, `Enquiry-to-Paid %`, `Out-of-Catchment %`, and `Net ROAS = Net Revenue / Ad Spend`.
3. **Flag Data Gaps Honestly:** If payment reconciliation is delayed (e.g., pending Tax-Free Childcare voucher settlement), report `Booked (Pending Payment)` separately from `Paid` — NEVER invent or extrapolate missing conversions.
4. **Check Attribution & Tracking Integrity:** Explicitly compare Meta-reported clicks/leads against GHL enquiries and payment records to surface tracking breaks immediately for Craft `21`.
5. **Submit to Review:** Save reconciled scorecard to Drive and submit the 8-field Result Package (`status = "Completed"` -> ClickUp `Review`).
