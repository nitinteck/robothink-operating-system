# Good Example — Craft 01 Non-Overlapping Coordinator Cycle

1. Lock acquired cleanly (`coordinator.lock`).
2. `SYN-02` accepted by Craft `25` -> `promote_eligible_waiting()` unlocks `SYN-03` (`Waiting -> Ready`).
3. Coordinator claims `SYN-03` under `exec-syn-03-r02` (`Ready -> Dispatched -> In Progress`), invokes `Antigravity` (`max_active_cards=1`), writes Result Package to ClickUp (`Review`), and exits (`rss_mb: 28.7`).
4. Subsequent scheduled tick sees `ready_count: 0` and exits immediately (`empty_queue_exit`).
