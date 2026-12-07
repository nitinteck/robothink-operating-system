# Craft 01 — Input Contract

## Required Inputs

1. Live ClickUp `Common Workboard` state (`native_8_status`: `Waiting`, `Ready`, `Dispatched`, `In Progress`, `Review`, `Accepted`, `Blocked`, `Needs Attention`).
2. Canonical 25-craft routing registry (`scripts/room/room_contracts.py`) and `ROM-01` Operating Manual.
3. Host capacity policy (`max_active_cards`, `max_dispatches`, lockfile path) and private operator config (`0600`, outside Git).

## Missing-Information Behaviour

If ClickUp authentication fails, `status_alignment_mode` is misconfigured, or a `Ready` card fails `validate_work_package()`, refuse dispatch, leave the card untouched or route to `Needs Attention`, and record the exact diagnostic error without silent drops.
