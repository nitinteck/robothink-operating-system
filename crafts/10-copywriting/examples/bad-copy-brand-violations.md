# Bad Example — Craft 10 Violations (Must Reject & Return to Ready)

> Enroll your child in the world's #1 cutting-edge robotics center program! Our Ofsted-compliant holiday camp accepts Tax-Free Childcare for ages 4 to 14. Cheap childcare alternative — book now on Pebble!

**Objective Failures Caught Automatically (`validate_brand_copy`):**
1. `brand_us_spelling:enroll`, `brand_us_spelling:center`, `brand_us_spelling:program`
2. `brand_banned_global:world's #1`, `brand_banned_global:cutting-edge`, `brand_banned_global:ofsted-compliant`, `brand_banned_global:cheap`
3. `brand_ofsted_age4_ineligible` (falsely claims Tax-Free Childcare covers 4-year-olds)
4. `brand_do_not_advertise_pebble` (advertises `"book now on Pebble"` instead of `robothink.co.uk`)
5. Missing venue name, missing postcode, missing dates.
