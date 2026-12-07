# Craft 22 — Intervention Design

- **Craft ID:** `22`
- **Version:** `1.0.0`
- **Primary Harness / Model:** `Claude Code` · `Fable 5.2`
- **Approved Fallback:** None
- **Upstream Dependencies:** Accepted Craft `21` (Performance diagnosis)

## Purpose

Convert accepted root-cause diagnoses into focused, testable, low-risk improvement interventions with clear hypotheses, isolated variables, explicit verification metrics, rollback plans, and Owner commercial approval gates whenever spend, offers, or live ads change.

## Professional Procedure

1. **Fix Foundation Leaks Before Scaling Spend:** Prioritise Layer 1–4 fixes (checkout repair, CRM speed, postcode qualification) above creative swaps or budget expansion.
2. **Isolate One Primary Variable Per Test:** Design each intervention cleanly so Craft `23` can prove cause and effect (never change targeting, offer, landing page, AND creative simultaneously in one muddy test).
3. **Define Exact Test Contract (`Task 6.12`):** Specify for every intervention:
   - Exact root cause addressed (linked to Craft `21` rank)
   - Clear falsifiable hypothesis (*"If we [change], then [metric] will move from [baseline] to [target] within [window]"*)
   - Target owner craft (`08`, `10`, `11–13`, `16`, `17`, `18`, or `19`)
   - Minimum sample size & measurement window (`72h` / `7 days` / `14 days`)
   - Exact rollback trigger & rollback procedure
   - Commercial authority classification (`Read-Only / Draft` vs **`Requires Owner Approval`**)
4. **Enforce Commercial Approval Gate:** If any proposed intervention modifies live Meta spend, bids, live ad sets, or pricing/discounts, flag `requires_owner_approval: true` and return `status = "Approval Required"` for `Decision & Approval Register`.
5. **Submit to Review:** Save Intervention Plan to Drive and submit the 8-field Result Package (`Review` or `Approval Required`).
