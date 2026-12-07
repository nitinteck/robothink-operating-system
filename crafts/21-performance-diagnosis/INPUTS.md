# Craft 21 — Input Contract

## Required Inputs

1. Accepted Craft `20` Reconciled Performance Scorecard (spend, clicks, CTR, enquiries, out-of-area %, booked, paid, refunded, True CPA).
2. Active campaign blueprint thresholds (`Task 6.12`) and Craft `19` anonymised weekly conversion notes.
3. Active creative & landing-page references (`Craft 08`, `11–13`, `16`).

## Missing-Information Behaviour

If Craft `20` reconciled numbers are unaccepted or missing payment/CRM funnel stages, return `status = "Blocked"` citing exact missing funnel data. Never recommend ad spend increases based on incomplete attribution.
