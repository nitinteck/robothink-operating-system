# Craft 23 — Input Contract

## Required Inputs

1. Accepted Craft `22` Intervention Design contract (baseline, hypothesis, threshold, minimum sample, window, rollback criteria).
2. Post-window Accepted Craft `20` Reconciled Performance Scorecard covering the exact test period (including cleared payments & refunds).
3. Execution log confirming when the change went live and any external incidents during the window.

## Missing-Information Behaviour

If the measurement window has not ended yet, or if post-window Craft `20` payment reconciliation is missing, return `status = "Blocked"` waiting for verified post-window data. Never call a test early on partial click data alone.
