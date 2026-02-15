# Specification

## Summary
**Goal:** Build a shareable, public-facing birthday greeting web experience with a consistent red tulips/red flowers theme, featuring a greeting letter and song section on one page and a yes/no poll with outcome effects on a second page.

**Planned changes:**
- Create exactly two navigable routes: a Birthday Greeting page and a Poll page, both reachable via direct URL and in-app links/buttons.
- Implement a consistent red tulips/red flowers visual theme across both pages (reds/rose tones + neutrals; avoid blue/purple as primary colors), using generated static floral assets.
- Birthday Greeting page: display the provided wish letter text exactly as supplied (including stylized Unicode) in a readable layout preserving line breaks.
- Birthday Greeting page: add a song section with an outbound YouTube link labeled “toota jo kabhi tara” (opens in new tab) and render the two provided lyric lines exactly beneath it.
- Poll page: ask “ARE YOU LIKE THIS” with a Yes/No selection; after selection, show an on-page outcome view (celebration for Yes, sad for No) with lightweight, performant client-side animations and a reset (“Try again”) control.
- Add generated floral images under `frontend/public/assets/generated/` and reference them directly from the frontend (no backend image fetching).

**User-visible outcome:** Visitors can open a single shareable link to view a red-tulips-themed birthday greeting with the letter and song link/lines, then navigate to a second page to answer a Yes/No poll and see a celebratory or sad animated outcome that can be reset.
