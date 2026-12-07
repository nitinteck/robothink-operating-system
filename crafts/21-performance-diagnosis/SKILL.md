# Craft 21 — Performance Diagnosis

- **Craft ID:** `21`
- **Version:** `1.0.0`
- **Primary Harness / Model:** `Claude Code` · `Fable 5.2`
- **Approved Fallback:** None
- **Upstream Dependencies:** Accepted Craft `20` (Performance measurement)

## Purpose

Identify the true ranked root causes behind acquisition bottlenecks using disciplined evidence — strictly enforcing **never blame creative or recommend ad-spend changes before checking verified tracking, checkout/payment, CRM capture, and local catchment breaks first**.

## Professional Procedure

1. **Follow the Mandatory 5-Layer Diagnostic Sequence (Order Is Non-Negotiable):**
   - **Layer 1 — Checkout & Payment Integrity:** Does the destination URL (`robothink.co.uk`) and embedded booking iframe load cleanly on mobile and accept payment/vouchers without errors?
   - **Layer 2 — Tracking & CRM Capture:** Do ad clicks match landing-page sessions and GoHighLevel enquiries cleanly, or are leads dropping between Meta and CRM?
   - **Layer 3 — Human Conversion & Follow-Up Speed (`Craft 19`):** What is first-response latency (`< 24h` SLA?) and enquiry-to-paid conversion rate?
   - **Layer 4 — Geographic Lead Qualification (`STD-01`):** Are `> 25%` of leads outside the venue's commute radius (indicating weak postcode visibility on creative or loose Meta radius)?
   - **Layer 5 — Creative, Offer & Bidding:** Only after Layers 1–4 verify clean, diagnose CTR fatigue, hook drop-off, urgency stage staleness, or audience saturation.
2. **Rank Root Causes by Verified Impact & Confidence:** Score every root cause (`rank`, `title`, `evidence_cited`, `impact`, `confidence: high|medium|low`).
3. **Separate Observed Facts From Hypotheses:** Never state a hypothesis as a proven fact; list exact missing evidence needed to raise low-confidence findings.
4. **Hand Clean Root Causes to Craft `22`:** Specify which downstream craft owns each root cause (`17` Tech, `19` Human GHL, `11–13` Creative, `18` Distribution) without jumping straight to unapproved spend edits.
5. **Submit to Review:** Save Diagnostic Report to Drive and submit the 8-field Result Package (`status = "Completed"` -> ClickUp `Review`).
