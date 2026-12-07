# Craft 01 — Acceptance Rubric (Craft 25 / Owner Verification)

## Objective Checks (Pass / Fail — All Must Pass)

- [ ] Overlapping runs exit immediately with `skipped_overlap` and zero duplicate dispatches.
- [ ] Empty `Ready` queues exit cleanly (`empty_queue_exit`) with zero specialist model invocations.
- [ ] Zero `Waiting` cards promote while any dependency remains unaccepted (`Review`, `Blocked`, or `Needs Attention`).
- [ ] Duplicate `(work_id, execution_id)` replays and stale results on `Accepted` cards are rejected automatically.
- [ ] Zero cards skip `Review` to become `Accepted`, and zero commercial approvals bypass `approved_by == "owner"`.

## Judgement Checks (Operational Assessment)

- **Resource discipline:** Do coordinator cycles stay lightweight (`< 60 MB` RSS) and leave host services undisturbed?
- **Audit clarity:** Can an operator reconstruct every promotion, claim, retry, and escalation directly from ClickUp comments?
