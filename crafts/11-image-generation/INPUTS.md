# Craft 11 — Input Contract

## Required Inputs

1. Accepted Craft `09` Creative Strategy Brief & Craft `10` approved on-image copy strings.
2. **Real attached RoboThink robot build photo(s)** from approved campaign/kit folders (mandatory — never generate from text alone).
3. **Official transparent brand logo file** (`RoboThink` logo for RoboThink / Holiday Camps by RoboThink; `creative IQ` logo for creative IQ — NEVER mix).
4. Confirmed venue postcode(s), exact dates, age range (`4–14`), confirmed Ofsted voucher ribbon eligibility (`true|false`), urgency stage label, and CTA text.
5. Standards: [_shared/uk-school-calendar-and-std01.md](../_shared/uk-school-calendar-and-std01.md).

## Missing-Information Behaviour

If real robot build photos, official logo file, venue postcode, dates, or Ofsted confirmation are missing, **STOP immediately** and return `status = "Blocked"` with exact `missing_information`. Never substitute stock photos or AI-hallucinated children.
