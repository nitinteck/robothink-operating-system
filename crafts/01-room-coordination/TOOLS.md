# Craft 01 — Permitted Tools & Authority Boundary

## Permitted Tools

- `Antigravity` (`Gemini Neon`) CLI / scheduled runtime + deterministic router (`scripts/room/coordinator_loop.py`, `room_router.py`, `clickup_workboard.py`).
- ClickUp REST API / MCP for `Common Workboard` and `Decision & Approval Register`.

## Authority Boundary

- **Authorised:** Promote eligible cards, claim `Ready` cards under unique Execution IDs, dispatch to configured harnesses, log failures to `Needs Attention`.
- **Strictly Prohibited:** Issuing Owner commercial approval, editing live Meta Ads spend, self-accepting specialist outputs, or running `ChatGPT Work`.
