# Craft 04 — Input Contract

## Required Inputs

1. Accepted Craft `02` Campaign Context (target UK town, full postcode, catchment radius, product format, brand key, target school break or term window).
2. Existing territory market notes (if checking reuse validity).

## Missing-Information Behaviour

If target UK postcode, borough, or school break/term window is missing, return `status = "Blocked"`. Cite exact source URLs and verification dates for every competitor price or school calendar date; mark unverified estimates explicitly.
