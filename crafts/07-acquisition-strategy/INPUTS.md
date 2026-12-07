# Craft 07 — Input Contract

## Required Inputs

1. Accepted Craft `02` Campaign Context (venue postcodes, catchment radius, capacity, budget ceiling or `TEST BASE` status).
2. Accepted Craft `05` Positioning (brand firewall & negative keywords) and Craft `06` Offer Design (dates, prices, 4 urgency stages).
3. Verified technical tracking state (pixel/CAPI availability on website vs booking iframe) and historical territory performance (if available).

## Missing-Information Behaviour

If venue postcodes, catchment radius, target capacity, or tracking reality are missing, return `status = "Blocked"`. Never invent historical CPA or ROAS figures.
