# Craft 18 — Input Contract

## Required Inputs

1. Explicit Owner approval card in ClickUp `Decision & Approval Register` specifying: permitted action (`PAUSED draft staging` vs `ACTIVE live spend`), exact daily/total budget ceiling, and flight dates.
2. Accepted Craft `07` Acquisition Strategy, Craft `10` Copy Pack, Craft `11–13` accepted static PNGs, Craft `16` accepted `.mp4`, and Craft `17` verified destination URLs/UTMs.
3. Authorised Ad Account / Page / IG mapping from private operator config (never hardcoded in public Git).

## Missing-Information Behaviour

If Owner approval is absent, `TEST BASE` mode is active, or ANY upstream creative/copy/tracking card is not `Accepted`, **STOP immediately** and return `status = "Approval Required"` or `status = "Blocked"`. Zero Meta Ads mutations may proceed.
