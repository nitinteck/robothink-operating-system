# Campaign Blueprint — UK Holiday Camps (Tasks 6.10, 6.11, 6.12)

**Version:** `1.0.0` · **Applies To:** `holiday_camps_robothink` (dedicated centres & confirmed host centres) and `holiday_camps_creative_iq` (local school halls & community venues)

## 1. UK School Calendar Seasonal Theme Kits

Select the exact Theme Kit matching the UK school break (never run standalone `"Holiday Camps"` without a host brand):

| Break Window | Seasonal Theme Kit | Palette | Signature Builds |
|---|---|---|---|
| February half term | **Half-Term Hackathon** | Host brand colours | Code & game-design challenges |
| Easter holidays | **Egg-gineering** | Blossom `#F6B3C8`, Daffodil `#F7D046` | Egg drops, egg launchers & protective builds |
| May half term | **Bug Bots** | Host brand colours | Minibeast robots |
| Summer holidays | **Summer Launch Lab** | Sunshine `#FFC23D`, Lagoon `#1C9BC3` | Rockets, space & launch challenges |
| October half term | **Fright Flight Club** | Pumpkin `#F2711C`, Midnight `#2A1F3D` | Gliders, flying bats & launchers |
| Christmas holidays | **Sleigh Engineers** | Frost `#BFE3F2`, Holly `#1F6B4A` | Sleighs & sleds, designed and speed-tested |

## 2. Work Graph & Artifact Reuse Rule (Task 6.10)

Reuse valid accepted `Customer Research (03)`, `Positioning (05)`, and `STD-01` benchmarks whenever territory and brand remain unchanged. Create only missing or seasonal work cards:

1. `02 Campaign Context` (dates, venue postcodes, capacity, offer, early-bird cutoff, confirmed Ofsted status) -> `25 QA`
2. `09 Creative Strategy` (theme angles + 4-stage urgency calendar + real kit photo mapping) -> `25 QA`
3. Parallel production after `09` Accepted:
   - `10 Copywriting` (4 urgency stage copy packs + exact Ofsted age 5–14 / age-4 caption wording) -> `25 QA`
   - `11 -> 12 -> 13 Static Creatives & 9:16 Endscreen` (`ChatGPT.com ImageGen` Option 2 + real builds + 4-element 360px standard) -> `25 QA`
   - `14 -> 15 -> 16 Vertical 30s Reels` (genuine `>= 80%` clear footage + Craft `13` 9:16 endscreen + 5-frame QA) -> `25 QA`
4. `18 Distribution` (`PAUSED` draft staging -> **Explicit Owner Approval Required** in `Decision & Approval Register` before ANY live spend)
5. `19 Customer Conversion` (Human team in GoHighLevel + direct `robothink.co.uk` checkout; never advertise Pebble publicly)
6. Continuous Loop (`20 -> 21 -> 22 -> 23 -> 24`): Measure -> Diagnose -> Propose Intervention -> Evaluate -> Curate Knowledge.

## 3. Mandatory Campaign Facts & Metric Definitions (Task 6.11)

Every Holiday Camp parent card in ClickUp `Campaign Register` MUST define:
- **Commercial Facts:** Venue name(s) & full postcode(s), exact camp dates, total capacity (seats), standard price, early-bird price & cutoff date, approved ad budget ceiling, target seat fill %, and catchment radius (`km`).
- **Authoritative Metric Definitions (Never Conflate Platform Pixel Estimates With Cash):**
  - **Enquiry / Lead:** Unique parent form submission, phone call, or WhatsApp enquiry recorded in GoHighLevel within target catchment.
  - **Booked:** Confirmed child place reserved in the booking system (`status = active/booked`, unique child-session seat).
  - **Paid:** Cleared payment received (card, Tax-Free Childcare, or childcare voucher reconciled in authoritative booking/payment records — `paid_amount_gbp > 0`).
  - **Cancelled / Refunded:** Any booking later reversed or refunded (`refunded_amount_gbp` deducted from gross bookings).
  - **Net Campaign Revenue:** `Sum(Paid) - Sum(Refunded)` strictly within the campaign attribution window.
  - **True Cost Per Paid Booking (CPA):** `Total Ad Spend / Count(Paid Net Bookings)`.

## 4. Continuous Improvement Triggers & Escalation Rules (Task 6.12)

- **Measurement Windows:** Early signal check at `72 hours` (tracking, delivery, click quality); formal performance diagnosis (`Craft 20 -> 21`) every `7 days` and at each urgency stage transition (Stage 1 -> 2 -> 3 -> 4).
- **Mandatory Diagnostic Order (Never Guess Creative First):** Verify (1) checkout/booking/payment link works, (2) CRM lead capture & human follow-up speed, (3) geographic catchment accuracy, BEFORE diagnosing creative or bidding.
- **Quantitative Escalation Thresholds:**
  - **Immediate `Needs Attention` + Owner Escalation:** Checkout broken, `0` leads after `£75` spend, `> 25%` out-of-catchment leads (signals postcode qualification failure on creative), or spend pacing `> 120%` of daily cap.
  - **Trigger `Craft 21` Diagnosis -> `Craft 22` Intervention:** Link CTR `< 1.0%` after `2,000` impressions, or enquiry-to-paid conversion `< 15%` after `10+` qualified enquiries.
- **Evidence Rule:** Every proposed budget, bid, targeting, or creative change must cite exact Meta + CRM + payment reconciled counts and obtain explicit Owner approval before changing live spend.
