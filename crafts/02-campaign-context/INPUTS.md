# Craft 02 — Input Contract

## Required Inputs

1. Owner campaign objective, target product (`Holiday Camps`, `Weekly Classes`, `Birthday Parties`), and target territory/venues.
2. Authoritative venue registry (full postcodes, confirmed Ofsted Voluntary Register status, catchment radius).
3. Approved pricing, early-bird cutoff dates, seat capacities, and campaign budget ceiling (or explicit `TEST BASE` directive).
4. Shared governance: [_shared/universal-contract.md](../_shared/universal-contract.md) and [_shared/uk-school-calendar-and-std01.md](../_shared/uk-school-calendar-and-std01.md).

## Missing-Information Behaviour

If dates, full UK venue postcode(s), confirmed Ofsted status, seat capacity, pricing, or brand assignment are missing, **STOP immediately** and return `status = "Blocked"` listing every missing item in `missing_information`. Never invent dates or default Ofsted to `true`.
