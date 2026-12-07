# Bad Example — Craft 01 Anti-Patterns (Reject on Sight)

1. **Unbounded Parallel Cron:** Firing 4 overlapping cron ticks on a 1-vCPU VPS without a lockfile, spawning duplicate specialist runs on the same `Ready` card.
2. **Premature Promotion:** Promoting a downstream copywriting card when upstream Creative Strategy is only in `Review` (`Finished != Accepted`).
3. **Blind Retry Loop:** Retrying a timed-out Meta Ads staging call 5 times instead of stopping cleanly into `Needs Attention` for reconciliation.
