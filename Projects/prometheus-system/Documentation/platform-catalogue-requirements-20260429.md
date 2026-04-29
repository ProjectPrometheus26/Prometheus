# Platform Catalogue Requirements — 2026-04-29

## Purpose
The Platform Catalogue is the browsable inventory and source of truth for reusable Prometheus platform assets. It must help Owners browse/understand/add reusable components and help Agents discover/select/consume existing modules before creating new ones.

## Canonical Location
`/Prometheus/Platform/catalogue`

Expected files:
- `index.html`
- `catalogue.css`
- `catalogue.js`
- `components.json`

## Component Sources
Represent reusable items from:
- `/Prometheus/Platform/js/modules`
- `/Prometheus/Platform/js/classes`
- `/Prometheus/Platform/css`
- `/Prometheus/Platform/database`

Future-compatible categories include: `ui-components`, `php-helpers`, `database-helpers`, `themes`, `templates`, `assets`.

## Required Component Definition
Each `components.json` entry must support:

```json
{
  "id": "construct-element",
  "name": "constructElement",
  "type": "js-module",
  "status": "active",
  "path": "/Prometheus/Platform/js/modules/constructElement.js",
  "description": "Constructs DOM elements safely using plain object options.",
  "usage": "import { constructElement } from '/Prometheus/Platform/js/modules/constructElement.js';",
  "example": "const card = constructElement({ type: 'div', className: 'card', content: 'Hello' });",
  "owner": "platform",
  "version": "1.0.0",
  "createdAt": "",
  "updatedAt": "",
  "tags": ["dom", "javascript", "utility"],
  "dependencies": [],
  "notes": "",
  "replacementId": "",
  "deprecationReason": ""
}
```

Optional deprecation fields: `replacementId`, `deprecationReason`.

## Required UI Functionality
1. Browse all registered components dynamically from `components.json`.
2. Search by name, description, tags, path, and type.
3. Filter by type, status, tag, and owner.
   - Minimum useful types: `js-module`, `js-class`, `css-theme`, `css-component`, `php-helper`, `database-helper`, `ui-component`, `template`.
   - Minimum useful statuses: `active`, `draft`, `deprecated`, `experimental`.
4. Component detail view showing full description, canonical path, usage/import instruction, example snippet, dependencies, notes, version, timestamps, and tags.
5. Add component form with at least name, type, status, path, description, usage, example, owner, version, tags, dependencies, notes. Front-end-only save may update in-memory JSON and offer downloadable/generated JSON.
6. Edit existing component definitions and generate updated JSON.
7. Copy buttons for import/include path, usage snippet, example snippet, and JSON definition.
8. Deprecated components remain visible and clearly marked with replacement/deprecation notes when available.

## Agent Behaviour Requirements
Agents must consult the Platform Catalogue before creating:
- a new JS utility
- a new CSS component
- a new PHP helper
- a new DB helper
- a repeated UI pattern

If a suitable component exists, agents should consume it. If no suitable component exists and a reusable component is created, the agent must also add or propose a catalogue entry.

## Owner Requirements
Owner must be able to browse all reusable platform assets, understand each component, copy usage examples, add definitions, identify deprecated/experimental components, and see what should be reused before building manually.

## Data Rules
- `components.json` is the source of truth.
- UI must not hard-code components.
- Catalogue must load/render entries dynamically.
- If `components.json` is missing or empty, show a helpful empty state explaining how to add the first component.

## Design Requirements
Dark, clean, sleek, modern, high readability, high signal, not generic admin dashboard.

Suggested layout:
- Top bar: title, summary counts, add button.
- Controls: search and filters.
- Main area: component cards or table.
- Detail panel/modal: selected component details.
- Add/edit modal: component definition form.

## Acceptance Criteria
Complete when:
- Loads `components.json`.
- Displays registered components dynamically.
- Supports search.
- Supports filtering by type/status/tag.
- Selecting a component shows full details.
- Usage/import examples are visible.
- Copy buttons work.
- Owners can add/generate a new component definition.
- Owners can edit/generate an updated definition.
- Deprecated components are clearly marked.
- Agents can use it as reliable source of reusable platform assets.

## Initial Components to Register
At minimum, `components.json` must include clear definitions for:
- `constructElement.js`
- `notify.js`
- `conn.php`
- `dbFunc.php`
- `prometheus-core.css`
- `prometheus-theme-dark.css`
- `prometheus-components.css`

Current catalogue preview URL: `http://127.0.0.1:8000/Platform/catalogue/index.html`
