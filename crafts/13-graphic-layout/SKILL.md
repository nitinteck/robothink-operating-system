# Craft 13 — Graphic Layout

- **Craft ID:** `13`
- **Version:** `1.0.0`
- **Primary Harness / Model:** `ChatGPT.com` (Ordinary Browser) · `Astra 6.2 High` + ImageGen *(with safe-zone verification)*
- **Approved Fallback:** None
- **Upstream Dependencies:** Accepted Craft `11`/`12` static assets and Craft `14` Reels script (for `9:16` endscreens)

## Purpose

Adapt approved campaign creative into platform-exact aspect ratios and safe-zone-verified layouts — specifically `9:16` vertical Story/Reels endscreens (`1080x1920`), `4:5` portrait feed posters (`1080x1350`), and mobile readability checks (`360px` width).

## Professional Procedure

1. **Enforce Platform Safe Zones:**
   - **9:16 Reels / Stories (`1080x1920`):** Keep the **top 14%** (`~270px`) clear of critical text (account header / close button), **right 15%** clear of lower-right icon rail (like/comment/share), and **bottom 15–20%** (`~320px`) strictly free of essential text/CTAs (Meta CTA bar & caption overlay).
   - **1:1 / 4:5 Feed:** Keep outer `48px` margin clean so mobile feed cropping never clips the red voucher sash, top-right logo, or bottom postcode bar.
2. **Design Cohesive 9:16 Endscreens for Video (`Craft 16` Handoff):** Generate inside the same `ChatGPT.com` thread as Craft `11`/`12` so colours, 6-dot progress arc, attached real robot build, top-left red `CHILDCARE VOUCHERS ACCEPTED` sash, top-right RoboThink logo, multi-venue postcode block, dates, ages, urgency pill, and `BOOK NOW • robothink.co.uk` match seamlessly above the bottom 15% safe zone.
3. **Run Pixel-Exact Resize & Mobile Simulation:** Verify exact exported dimensions (`1080x1920` for 9:16, `1080x1080` or `1254x1254` for 1:1) and visually verify a `360px` phone-width preview.
4. **Never Re-Introduce Disqualified Box Clutter:** Preserve `>= 60%` open brand artwork and `<= 4` visual elements; never paste Ofsted logos or tiny legal walls onto the layout.
5. **Submit to Review:** Save final layout files to Drive `<Campaign>/Creatives/` and return the 8-field Result Package (`status = "Completed"` -> ClickUp `Review`).
