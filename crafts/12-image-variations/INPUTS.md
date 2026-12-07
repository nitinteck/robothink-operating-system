# Craft 12 — Input Contract

## Required Inputs

1. Accepted Craft `11` hero benchmark image + source ChatGPT thread URL.
2. Complete 4-stage urgency messaging table from Accepted Craft `09` & Craft `10`.
3. Exact per-venue location labels and full UK postcodes for every target catchment.
4. Additional genuine RoboThink build photos (optional 2nd/3rd kit build for Stage 3/4 freshness).

## Missing-Information Behaviour

If the approved Craft `11` hero benchmark does not exist yet, or if any stage deadline/price/postcode is unconfirmed, return `status = "Blocked"`. Never generate variations off an unaccepted Craft `11` draft.
