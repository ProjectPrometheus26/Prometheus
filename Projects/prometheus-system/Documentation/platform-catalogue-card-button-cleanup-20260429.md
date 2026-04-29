# Platform Catalogue Card Button Cleanup — 2026-04-29

## Context
The catalogue is much better after the density/list fix, but `component-card` rows still have buttons that are partly/off screen. The same actions already exist in the detail pane, so row-level buttons are redundant.

Preview URL:
`http://127.0.0.1:8000/Platform/catalogue/index.html`

## Required change
- Remove/scrap action buttons from the component cards/list rows.
- Keep card/list rows focused on selecting the component and showing compact metadata.
- Preserve all copy/action buttons in the detail pane.
- Make sure the full component-card content is visible without off-screen controls.
- If row interactions are needed, make the whole row/card selectable, with clear selected/hover state.

## Acceptance
- No component-card/list row buttons appear off-screen.
- Redundant row buttons are removed.
- Detail pane buttons remain available and functional.
- Selecting a component from the list still works clearly.
- Existing catalogue functionality remains intact.

## Implementation notes
- Removed row-level `Details`, `Copy`, and `Edit` buttons from `renderCards()`.
- Kept each card as a selectable, keyboard-accessible row with `role="button"`, `tabindex="0"`, Enter, and Space support.
- Removed the `.card-actions` grid row from card CSS and added a visible focus state.
- Detail-pane copy/edit actions remain unchanged.

## Verification
- `node --check Prometheus/Platform/catalogue/catalogue.js`
- `python3 -m json.tool Prometheus/Platform/catalogue/components.json`
- `curl http://127.0.0.1:8000/Platform/catalogue/index.html` returned HTTP 200.
- `curl http://127.0.0.1:8000/Platform/catalogue/catalogue.js` returned HTTP 200.
