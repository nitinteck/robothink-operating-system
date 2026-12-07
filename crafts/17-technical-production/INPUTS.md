# Craft 17 — Input Contract

## Required Inputs

1. Accepted Craft `08` Conversion Design Spec or approved technical architecture card.
2. Exact authorised repository paths, destination URLs, and non-destructive test boundaries.
3. Explicit Owner approval before any live production server, DNS, CRM webhook, or public GitHub change.

## Missing-Information Behaviour

If target URLs, repository paths, or deployment permissions are missing or ambiguous, return `status = "Blocked"` or `status = "Approval Required"`. Never probe undocumented host services or bypass permission checks.
