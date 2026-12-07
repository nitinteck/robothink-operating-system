# Good Example — Craft 25 Independent QA Audit

**Reviewed Card:** `SYN-02` (`exec-syn-02-r01` vs `exec-syn-02-r02`) · **Craft:** `10 Copywriting`

### Attempt 1 (`exec-syn-02-r01`) -> **RETURNED / BLOCKED**
- **Objective Failure:** `validate_brand_copy()` flagged `brand_do_not_advertise_pebble` on `"Book now on Pebble"`.
- **Action:** Blocked automatic advancement; returned to `Ready` with exact fix: *"Replace Pebble mention with direct CTA to robothink.co.uk."*

### Attempt 2 (`exec-syn-02-r02` / `r03`) -> **ACCEPTED**
- **Objective Checks:** `validate_brand_copy()` = `0` errors; UK spelling verified; postcode `HA7 4AL` + dates `15–17 Feb 2027` + ages `4–14` verified above fold; Ofsted age `5–14` vs age `4` split exact; zero PII.
- **Verdict:** `Accepted` (`Review -> Accepted`), unlocking downstream `SYN-03`. Commercial spend remains held for Owner approval.
