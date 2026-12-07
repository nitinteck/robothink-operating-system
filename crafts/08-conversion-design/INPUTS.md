# Craft 08 — Input Contract

## Required Inputs

1. Accepted Craft `06` Offer Design (prices, early-bird dates, payment/voucher rules) and Craft `07` Acquisition Strategy (ad objectives, channels).
2. Existing `robothink.co.uk` landing page URL and embedded booking iframe flow details.
3. Human conversion team (`Craft 19`) GoHighLevel pipeline stages and follow-up capacity.

## Missing-Information Behaviour

If destination URL, booking checkout flow, or approved pricing/dates are missing, return `status = "Blocked"`. Never invent fake checkout URLs or assume automatic CRM webhooks exist without Craft `17` verification.
