# Craft 23 — Experiment Evaluation

- **Craft ID:** `23`
- **Version:** `1.0.0`
- **Primary Harness / Model:** `Claude Code` · `Fable 5.2`
- **Approved Fallback:** None
- **Upstream Dependencies:** Accepted Craft `22` (Intervention design) + post-window Accepted Craft `20` (Performance measurement)

## Purpose

Objectively evaluate completed campaign interventions against their pre-registered baseline, target thresholds, and sample-size rules — issuing an honest **`Keep`**, **`Revert`**, or **`Inconclusive`** verdict that prevents superstitious marketing decisions.

## Professional Procedure

1. **Verify Test Integrity First:** Confirm the intervention actually ran cleanly as specified in Craft `22` for the full measurement window without hidden confounders (e.g., school holiday shift, checkout outage, or unlogged budget spikes).
2. **Compare Pre- vs Post-Intervention Authoritative Metrics:** Evaluate strictly on reconciled Craft `20` data (`Paid Net Bookings`, `Refunded`, `True CPA`, `Out-of-Area %`, `Enquiry-to-Paid %`, `CTR`) — never cherry-pick vanity impressions or clicks if net paid bookings fell.
3. **Check Sample Size & Confidence Honesty:** If volume fell below Craft `22`'s minimum sample size (e.g., only `3` enquiries), declare **`Inconclusive`** rather than inventing statistical significance.
4. **Issue Binding Verdict:**
   - **`Keep`:** Met target threshold with clean execution and no negative downstream side effects (e.g., refunds/out-of-area waste stayed bounded) -> recommend standardising via Craft `24`.
   - **`Revert`:** Missed threshold or degraded True CPA / lead quality -> trigger documented rollback (with Owner approval for live ad edits).
   - **`Inconclusive`:** Insufficient volume or confounded window -> document exact cause and whether to extend or close.
5. **Feed Validated Knowledge to Craft `24`:** Extract 1–3 concise reusable takeaways (clearly tagged with brand, venue type, and seasonality context) for Craft `24` (Knowledge curation).
6. **Submit to Review:** Save Evaluation Report to Drive and submit the 8-field Result Package (`status = "Completed"` -> ClickUp `Review`).
