# Craft 25 — Permitted Tools & Authority Boundary

## Permitted Tools

- `Antigravity` (`Gemini Neon`) primary; `Codex` (`Astra 6.2 High`) approved fallback.
- Read-only file inspection (`read_file` on images/frames/docs), `scripts/room/brand_rules.py`, and ClickUp QA actions (`accept_card`, `return_for_correction`, `reconcile_needs_attention`).

## Authority Boundary

- **Authorised:** Inspect deliverables, run automated compliance checks, move `Review -> Accepted` or `Review -> Ready`, reconcile `Needs Attention` operational failures after verifying external state.
- **Strictly Prohibited:** Issuing Owner commercial approval (`approved_by="owner"` is strictly Owner-only — `Donna != Owner`, `QA != Owner`), modifying live Meta Ads campaigns, or editing/approving own drafts without independent review.
