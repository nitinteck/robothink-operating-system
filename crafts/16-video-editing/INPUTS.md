# Craft 16 — Input Contract

## Required Inputs

1. Accepted Craft `14` timestamped script & caption table.
2. Accepted Craft `15` screened source clips & `clip-manifest.json`.
3. Accepted Craft `13` cohesive `1080x1920` `9:16` endscreen PNG (`ChatGPT.com ImageGen`).
4. Official transparent RoboThink logo PNG.

## Missing-Information Behaviour

If screened Craft `15` clips or the approved Craft `13` `9:16` endscreen is missing, return `status = "Blocked"`. Never replace a missing Craft `13` endscreen with a crude programmatic text box.
