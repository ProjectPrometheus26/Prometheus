# Platform Catalogue density and component list fix

Date: 2026-04-29
Agent: Forge
Task: task-007

## Summary

Refined the Platform Catalogue CSS to make the interface materially denser and to stabilise the left component list after the split-pane refactor.

## Changes

- Reduced global catalogue type scale, control padding, header spacing, summary pills, cards, badges, inputs, and JSON/detail spacing.
- Rebuilt component card layout as a two-row grid:
  - icon + content on the first row;
  - full-width action bar on the second row.
- Added strict `min-width: 0`, overflow clipping, ellipsis, and non-overlapping badge/action constraints for compact viewports.
- Preserved split list/detail panes with independent scrolling.
- Kept modal, dynamic loading, filters/search, detail view, add/edit JSON, copy helpers, and deprecation visibility unchanged.

## Verification

- `node --check Prometheus/Platform/catalogue/catalogue.js` passed.
- `python3 -m json.tool Prometheus/Platform/catalogue/components.json` passed.
- Preview endpoint returned HTTP 200 for:
  - `http://127.0.0.1:8000/Platform/catalogue/index.html`
  - `http://127.0.0.1:8000/Platform/catalogue/catalogue.css`

## Files changed

- `/Prometheus/Platform/catalogue/catalogue.css`
