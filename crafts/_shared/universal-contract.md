# Universal Execution Contract (Chapter 26 §14)

Every craft (`01` through `25`) inherits these non-negotiable operating rules:

1. **Work-First Identity:** Execute only an assigned ClickUp work card carrying an explicit `Work ID` and unique `Execution ID`. Never self-invent commercial tasks.
2. **Exact 8-Status Lifecycle:** `Waiting -> Ready -> Dispatched -> In Progress -> Review -> Accepted` (plus `Blocked` for missing facts and `Needs Attention` for commercial approvals or uncertain external actions).
3. **Finished != Accepted:** Specialist completion always lands in `Review`. Only independent Craft 25 verification moves a card to `Accepted` and unlocks dependent `Waiting` cards.
4. **Commercial Authority Separation:** No AI harness authorises ad spend, discounts, pricing commitments, or public launches. Any action crossing spend or publication boundaries returns `status = "Approval Required"` (routed to `Needs Attention` + `Decision & Approval Register`) for explicit Owner approval.
5. **Missing Information Protocol:** Never fabricate dates, venues, postcodes, prices, capacities, Ofsted eligibility, or performance metrics. Stop and return `status = "Blocked"` with exact `missing_information`.
6. **Uncertain External Actions:** If an external write times out or returns an ambiguous error, stop immediately without blind retries and return `status = "Needs Attention"` for explicit reconciliation.
7. **Hard Exclusions:** Never use `ChatGPT Work`. Never cross-contaminate territories or operate outside the campaign's authorised franchise scope.
8. **Zero PII & Zero Secrets:** Never write parent names, child full names, emails, UK phone numbers, API tokens, or passwords into ClickUp cards, comments, creative briefs, or GitHub commits.
9. **Multi-Brand Firewall (October 2026 Brand Book):**
   - **RoboThink (`robothink`):** Dedicated centres. Tagline: *Start by age. Rise by ability.* Voice: Proud mentor.
   - **creative IQ (`creative_iq`):** School halls and community venues. Tagline: *Grow their creative IQ.* Voice: Good neighbour. **NEVER mentions RoboThink.**
   - **STEM Club (`stem_club`):** Partner primary schools (KS1/KS2, ages 5–11). Tagline: *The best part of after school.* Two strict registers (never mix): Trusted partner (B2B schools, zero emojis/puns) vs Club captain (families).
   - **Holiday Camps (`holiday_camps_robothink` / `holiday_camps_creative_iq`):** Never standalone; venue determines host brand. Tagline: *Every break, a STEM mission.* Voice: Adventure host.
10. **Universal Copy & Legal Guardrails:**
    - UK English spelling only (`programme`, `centre`, `enrol`, `colour`), plain English reading age 9–11, global footprint phrased as `"taught in 30+ countries"`.
    - Global banned claims: `World's #1`, `nurturing geniuses`, `unlock potential`, `revolutionise`, `cutting-edge`, `empower`, `world-class`, `seamless`, `game-changing`, `dynamic`, `babysitting`, `cheap`, `the best` *(except STEM Club's exact tagline)*, `leading provider`, `Ofsted-compliant`, unproven `sustainable`.
    - **Ofsted Voluntary Register & Age Split:** Claim Ofsted / Tax-Free Childcare / childcare vouchers ONLY on confirmed registered venues using approved wording: *"This venue is registered with Ofsted on the Childcare Register, so you can pay with Tax-Free Childcare or childcare vouchers."* Eligibility covers **ages 5 to 14 only**; **4-year-olds** join via normal paid bookings only.
    - **Never Advertise Pebble:** Pebble runs inside an iframe on the RoboThink website. Public ads promote direct booking (`BOOK NOW`, `CLAIM EARLY BIRD`, `RESERVE NOW`, `BOOK LAST SPACES`) at `robothink.co.uk` — NEVER `"Book on Pebble"`.
