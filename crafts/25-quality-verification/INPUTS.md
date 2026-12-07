# Craft 25 — Input Contract

## Required Inputs

1. Target ClickUp card in status `Review` with exact `Work ID`, `Execution ID`, and Result Package comment.
2. Actual artifact file paths (Markdown brief, copy pack, full-resolution PNGs, exported `.mp4` + extracted keyframes) — NEVER review from a text summary alone.
3. Target craft's `ACCEPTANCE.md` rubric + accepted upstream source-of-truth cards (`02`, `06`, `09`).
4. Deterministic validators (`scripts/room/brand_rules.py` and `scripts/room/room_contracts.py`).

## Missing-Information Behaviour

If referenced artifact files do not exist, cannot be opened, or lack upstream factual truth to verify against, do NOT accept the card — return `status = "Blocked"` or `return_for_correction` citing the exact missing files.
