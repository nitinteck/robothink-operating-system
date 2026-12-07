# Good Example — Craft 18 Safe Staging & Gate Compliance

1. `TEST BASE` directive active -> Craft `18` holds all Meta uploads, logs zero-spend hold on ClickUp `CA-SE05` and `Campaign Register`, and executes `0` mutating Meta API calls.
2. When Owner explicitly approves `PAUSED` drafts (`Decision & Approval Register`), Craft `18` stages two geo-fenced ad sets (`8 km` and `6 km`) in `PAUSED` status, posts exact remote IDs and previews, and returns `Approval Required` before any `ACTIVE` spend.
