# ShowScraper — Agent Guide

> Audience: code assistants (Codex/Claude). Primary focus: the React frontend. The scraper lives in `proteanP/ShowScraper_Standalone`.

## Fast facts
- Live site: `bayareashows.org`
- Data: public JSON in GCS bucket `show-scraper-data/`
- Main code: `frontend/`
- The active ShowScraper workload runs natively on the `show-scraper` Sprite, without Docker.

## Frontend (React + Vite)
- Location: `frontend/` (Vite, config in `vite.config.js`; tests run with Vitest); uses Leaflet, Moment, Recoil. Styling is one hand-written `src/App.css` (white on black, Instrument Serif + IBM Plex Sans, 36/16/13px scale); Bulma is no longer imported.
- Design rules (owner's): event titles always shown, no compact mode, no explanatory/filler microcopy, tight type scale, consistent vertical dividers in the grid. East Bay is always listed first (`REGION_SORTING` in `utils/regionUtils.js`).
- Data flow: `src/utils/GcsDataLoader.js` fetches `sources.json` + per-venue `{venue}.json` from GCS (decoding HTML in titles/details, unpacking The List's JSON titles); groups events by `MM-DD` (year omitted to avoid Dec/Jan issues). `App.jsx` then drops events outside today..+1 year (`dropOutOfRangeEvents`) so stale listings don't reappear next year; `resolveDayKey` turns a key into its next real date.
- Views (route prop in `src/App.jsx`, hash routes in `src/index.jsx`): Flyers View (`#/TextAndImagesView`), Shows by Venue (`#/ShowsByVenueView[?q=]`, venue-by-day grid built by `utils/gridUtils.js`, details in `EventPopover`), Calendar View (`#/CalendarView`, default), Map View (`#/MapView`, Leaflet restyled dark via CSS filters, marker/location-override behavior unchanged), Venues (`#/VenuesListView`), About (`#/About`). Header/footer links (Scraper Log, Suggest Improvement, Other event lists) live in `components/header/`.
- AI research UI (its backend, `llm-server/`, was removed on 2026-11-17, so the button currently has no server; the staged design is kept in the KB note `PROJECTS/SHIPPABLE/BAY_AREA_SHOWS/AI_RESEARCH_WORKFLOW`):
  - Flagged off (`FEATURE_FLAGS.SHOW_AI_RESEARCH_UI`); button `AIResearchControls.jsx` (via `EventButtons`), modal `AIResearchModal.jsx`, styles in `components/ai_research/ai-research.css`.
  - Endpoint config in `src/config.js`: prod `https://llm-backend.dissonant.info/tasks/concert-research`, dev `http://localhost:8000/tasks/concert-research`.
  - Workflow: request quick summary (`quick` SSE); auto-start detailed unless cached. Shows per-artist progress bars; renders markdown.
  - Caching: `localStorage` per event+mode; “Re-fetch” clears caches. Sample mode via `API_CONFIG.USE_SAMPLE_DATA=true`.
- Calendar links: Google/ICS come from `utils/calendarLinkUtils.js` (`GoogleCalendarButton`, `IcalCalendarButton`, `EventDetails`). Flyers without their own image are not shown.
- Venue coordinate overrides: canonical tuples are in `frontend/src/venueLocationOverrides.json`; validate or append proposal batches with `npm run venue-overrides:update -- --input <file> [--dry-run]` from `frontend/`.
- Dev start: `yarn install && yarn start` in `frontend/`. Tests: `yarn test`.

## What to do as an agent
- Default to consulting this file first. Keep AGENTS.md updated; avoid duplicative docs.
- If editing Claude-specific guidance, keep it brief and point back here.
- After making code changes, default to committing them and opening a PR unless the user explicitly asks for direct publishing. Frontend deployment is handled by GitHub Pages Actions after merges to `master`.

## Common troubleshooting
- Missing AI results: clear `localStorage` entries for the event; use “Re-fetch” button.
- Year off in dates: grouping intentionally ignores year—don’t “fix” without redesign.
