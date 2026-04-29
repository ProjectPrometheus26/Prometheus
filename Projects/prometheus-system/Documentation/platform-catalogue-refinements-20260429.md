# Platform Catalogue refinements — 2026-04-29

## Scope
Refined `/Prometheus/Platform/catalogue` for task-006, preserving the dynamic `components.json` source-of-truth workflow while improving density, modal reliability, and split-pane usability.

## Implemented
- Removed the hero description copy and compressed header, stats, and action buttons.
- Converted search/filter controls into a compact collapsible panel with active-filter summary text.
- Changed the component browser to a left-side single-column list of compact collapsed rows.
- Added friendly type icons for JavaScript, CSS, PHP, database, UI, and template component types.
- Anchored the component detail panel on the right with independent scrolling.
- Minimized full-page overflow on desktop; list and detail panes scroll separately.
- Converted the generated JSON block into a collapsible section.
- Fixed modal close/cancel handling so it never triggers required-field validation.
- Stabilized modal scrolling with fixed dialog bounds and an internal scroll region.
- Kept native `showModal()` backdrop behavior and added backdrop-click close for a clear blocking overlay.

## Verification
- `node --check Prometheus/Platform/catalogue/catalogue.js`
- `python3 -m json.tool Prometheus/Platform/catalogue/components.json`
- `curl http://127.0.0.1:8000/Platform/catalogue/index.html` → HTTP 200
- `curl http://127.0.0.1:8000/Platform/catalogue/catalogue.js` → HTTP 200
- `curl http://127.0.0.1:8000/Platform/catalogue/components.json` → HTTP 200

## Files changed
- `/Prometheus/Platform/catalogue/index.html`
- `/Prometheus/Platform/catalogue/catalogue.css`
- `/Prometheus/Platform/catalogue/catalogue.js`
