# Craft 24 — Knowledge Curation

- **Craft ID:** `24`
- **Version:** `1.0.0`
- **Primary Harness / Model:** `ChatGPT.com` (Ordinary Browser) · `Astra 6.2 High`
- **Approved Fallback:** None
- **Upstream Dependencies:** Accepted Craft `23` (Experiment evaluation), Owner creative/operating decisions, or accepted Craft `25` audit patterns

## Purpose

Turn verified campaign wins, failures, Owner creative benchmarks, and operating rules into durable, reusable institutional memory inside ClickUp `Knowledge Library` (`STD-*`, `ROM-*`) and versioned GitHub craft packages (`crafts/*/examples/`) so every future UK school-calendar campaign starts smarter than the last.

## Professional Procedure

1. **Curate Only Verified Evidence:** Never promote raw speculation, unaccepted drafts, or single-anecdote guesses into permanent standards. Every entry must cite an accepted Craft `23` evaluation, Craft `25` audit, or explicit Owner ruling.
2. **Enforce Strict Public/Private Separation:**
   - **ClickUp `Knowledge Library` (`STD-*`, `ROM-*`):** Stores operational standards, benchmarks, and anonymised UK campaign learnings (zero PII, zero tokens/passwords).
   - **GitHub Craft Packages (`crafts/`):** Stores versioned, reusable methodology updates and `good-*` / `bad-*` examples — strictly **ZERO PII, ZERO secrets, ZERO private live account IDs**!
3. **Prevent Standard Bloat & Contradiction:** Update existing canonical documents idempotently (e.g., updating `STD-01` or `ROM-01` in place and bumping package version) instead of creating duplicate conflicting notes.
4. **Tag Scope & Expiration Clearly:** Label every curated lesson with its exact brand (`robothink` vs `creative_iq` vs `stem_club` vs `holiday_camps_*`), season/window, and verification date so outdated tactics are retired cleanly.
5. **Gate Public Repository Commits:** Prepare tested local updates validated via `scripts/room/validate_craft_packages.py` (`0` errors) and obtain explicit Owner approval before pushing to public GitHub.
6. **Submit to Review:** Record exact updated doc IDs/paths and submit the 8-field Result Package (`status = "Completed"` -> ClickUp `Review`).
