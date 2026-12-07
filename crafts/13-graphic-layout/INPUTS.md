# Craft 13 — Input Contract

## Required Inputs

1. Accepted Craft `11` / `12` visual benchmark & brand assets (real robot build photo + official transparent logo).
2. Target platform layout specifications (`1:1`, `4:5`, `9:16` Reels endscreen) and multi-venue postcode strings.
3. Approved on-image copy and urgency stage text from Craft `10`.

## Missing-Information Behaviour

If target aspect ratios, exact venue postcodes, or approved Craft `11` benchmark visuals are missing, return `status = "Blocked"`.
