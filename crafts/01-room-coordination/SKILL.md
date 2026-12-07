# Craft 01 — Room Coordination

- **Craft ID:** `01`
- **Version:** `1.0.0`
- **Primary Harness / Model:** `Antigravity` · `Gemini Neon`
- **Approved Fallback:** None
- **Upstream Dependencies:** Active ClickUp `Common Workboard` (`native_8_status`) and accepted campaign triggers

## Purpose

Operate the non-overlapping single-dispatcher coordination loop that reads ClickUp `Common Workboard`, promotes eligible `Waiting` cards once all dependencies are `Accepted`, claims `Ready` work under unique `(work_id, execution_id)` locks, routes each card to its configured harness within host concurrency limits, and exits cleanly on an empty queue.

## Professional Procedure

1. **Acquire Single-Dispatcher Lock:** Obtain the non-blocking OS lockfile (`coordinator_loop.py`) before reading or mutating workboard state. If another cycle holds the lock, exit immediately (`skipped_overlap`) without double-dispatching.
2. **Promote Eligible Dependencies:** Inspect all `Waiting` cards and promote to `Ready` ONLY when every upstream card in `depends_on` is `Accepted`.
3. **Respect Host Capacity & Concurrency:** Count cards in `Dispatched` or `In Progress`. If active count meets `max_active_cards` (`1` default on 1-vCPU Hostinger VPS), exit cleanly (`skipped_at_capacity`).
4. **Exit Cleanly on Empty Queue:** If zero `Ready` cards exist, log elapsed time and RSS metrics (`empty_queue_exit`) and exit with zero unnecessary LLM calls.
5. **Claim & Dispatch Deterministically:** Assign the next unique `Execution ID` (`exec-<work_id>-r<nn>`), transition `Ready -> Dispatched -> In Progress`, invoke the card's configured harness adapter (`ChatGPT.com`, `Claude Code`, `Antigravity`, `Codex`, `Muse`, or `Human`), and record the returned Result Package (`Review`, `Blocked`, or `Needs Attention`).
6. **Handle Faults Without Blind Retries:** Allow at most `1x` bounded retry for safe read-only transient launch failures; route persistent failures or uncertain external actions straight to `Needs Attention` for explicit reconciliation.
7. **Never Bypass Maker-Checker or Owner Authority:** Never move a card directly from `In Progress` to `Accepted`, and never approve commercial spend or publication.
