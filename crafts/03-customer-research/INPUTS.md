# Craft 03 — Input Contract

## Required Inputs

1. Accepted Craft `02` Campaign Context (brand, product format, target territory, age range).
2. Authorised read-only anonymised CRM enquiry summaries, anonymised call insights, consented reviews, or prior accepted territory research cards.

## Missing-Information Behaviour

If no authorised anonymised customer data exists for the target territory/brand, do NOT invent parent quotes or statistics. Either return `status = "Blocked"` requesting authorised data, OR clearly label desk-research hypotheses as unverified hypotheses requiring Owner validation.
