# Craft 15 — Input Contract

## Required Inputs

1. Accepted Craft `14` timestamped script and shot plan.
2. Authorised Google Drive path to genuine consented RoboThink video footage and real kit build photos.
3. Explicit Owner approval + budget ceiling BEFORE invoking any paid external video-generation API (`Higgsfield` / `Fal`).

## Missing-Information Behaviour

If consented raw footage is unavailable OR if paid video generation API spend is needed without recorded Owner approval, return `status = "Blocked"` or `status = "Approval Required"`. Never spend unapproved generation credits or fabricate classroom scenes.
