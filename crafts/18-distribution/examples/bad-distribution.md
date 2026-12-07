# Bad Example — Craft 18 Critical Violations (Hard Stop)

1. Activating a live `£50/day` Meta campaign because Craft `25` marked the creative `Accepted` (QA acceptance is NEVER spend authority!).
2. Treating a forwarded assistant message (`Donna`) as Owner approval (`PermissionError`).
3. Retrying a timed-out `create_campaign` POST blindly without checking Meta first (creates duplicate live campaigns!).
