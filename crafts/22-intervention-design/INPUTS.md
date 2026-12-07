# Craft 22 — Input Contract

## Required Inputs

1. Accepted Craft `21` Performance Diagnosis Report (ranked root causes & baseline metrics).
2. Accepted Craft `02` Campaign Context (remaining dates, remaining seat capacity, remaining approved budget ceiling).
3. Active campaign blueprint escalation & improvement rules (`Task 6.12`).

## Missing-Information Behaviour

If Craft `21` diagnosis is not `Accepted`, or if remaining budget/seat capacity/flight days are missing, return `status = "Blocked"`. Never design a 14-day test for a camp starting in 4 days.
