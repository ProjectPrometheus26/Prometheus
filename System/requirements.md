# Lean Prometheus v2 — Updated Requirements

1. Core Operating Model

Prometheus will now run as a lean 4-agent execution organisation.

The active core agents are:

| Agent | Role |
| --- | --- |
| Atlas | Control plane: task creation, routing, ownership, priorities, handoffs |
| Oracle | Discovery engine: research, validation, ideation, options |
| Forge | Delivery engine: specification, build, review, polish, repo-ready output |
| Sentinel | Watchdog: stale-task detection, audit, metrics, drift, truth checks |

Former specialist roles such as Muse, Vector, Titan, Nova, and Helix are retained as capability modes, not separate active agents for now.

Forge may internally perform architecture/specification, implementation, self-review, and release packaging.
Oracle may internally perform ideation, validation, and research.
Atlas may internally perform lightweight organisational design and capability scaling decisions.
Sentinel remains independent to protect operational truth.

2. Root Folder Structure

Prometheus will use this canonical structure:

```text
/Prometheus
 /System
 /Platform
 /Projects
```

`/Prometheus/System` stores operational state.
`/Prometheus/Platform` stores reusable platform-level assets, components, modules, styling, database helpers, and catalogue.
`/Prometheus/Projects` stores all project-specific work.

3. Project Folder Structure

Every project must live in `/Prometheus/Projects/project-slug` and contain:

```text
/Documentation
/Assets
/Build
project.json
```

Documentation contains written project material: briefs, requirements, research notes, specifications, decisions, review notes, release notes, publish notes, and handoff notes.
Assets contains images, logos, screenshots, mockups, audio, reference files, seed data, and owner-provided assets.
Build contains the actual working deliverable: PHP, HTML, CSS, JavaScript, project-specific modules, and local configuration examples.

4. System State Files

Prometheus must maintain shared operational state in:

- `/Prometheus/System/tasks.json`
- `/Prometheus/System/projects.json`
- `/Prometheus/System/agents.json`
- `/Prometheus/System/events_YYYYMMDD.json`
- `/Prometheus/System/controls.json`
- `/Prometheus/System/metrics.json`

These files are the operational truth layer. Conversation is not state.

5. Task Discipline

Every meaningful piece of work must be represented in `tasks.json`.
Allowed statuses: queued, active, blocked, review, done, cancelled.
Allowed stages: brief, research, ideation, spec, implementation, review, release, ops.
An active task with no update for 30 minutes is stale. Sentinel must detect and surface stale work.

6. Platform Folder Structure

```text
/Prometheus/Platform
 /js
 /modules
 /classes
 /css
 /themes
 /components
 /database
  conn.php
  dbFunc.php
 /catalogue
  index.html
  catalogue.js
  catalogue.css
  components.json
 platform.json
```

7. Platform JavaScript Modules

Reusable JS modules live in `/Prometheus/Platform/js/modules`.
Core locked modules: `constructElement.js`, `notify.js`.
`constructElement.js` is the canonical DOM construction utility and must support `alt` to match its JSDoc.
`notify.js` is the canonical notification/toast utility. Projects must import and consume it rather than forking it.

8. Platform CSS

Reusable styling lives in `/Prometheus/Platform/css`:
`prometheus-core.css`, `prometheus-theme-dark.css`, `prometheus-components.css`, `notify-theme.css`.

9. Platform Database Layer

Canonical location: `/Prometheus/Platform/database`.
Required files: `conn.php`, `dbFunc.php`.
Database connection logic must not be duplicated inside projects; generic DB operations belong in Platform; credentials/config must be safe; database-consuming projects must document DB requirements.

10. Platform Catalogue

Canonical location: `/Prometheus/Platform/catalogue`.
Supports browsing JS modules, CSS components/themes, PHP/database helpers, descriptions, import/include paths, usage examples, version/date/owner, and adding component definitions.
Every platform component/module/helper must have a definition entry.
Agents must consult the catalogue before creating new reusable utilities.

11. Web Development Standards

Most web work uses PHP, HTML, CSS, and vanilla JavaScript. Prefer reusable platform modules, shared platform CSS, ESM-style JS, constructElement for DOM creation, notify for notification UX, and platform DB helpers for PostgreSQL-backed work.

12. Repository Model

Each substantial project should have a project-specific GitHub repository. Branch names: `main` and `dev` only. `main` is stable approved state; `dev` is active integration state.

13. Token Minimisation Rules

Runtime prompts should be short. Full doctrine and documentation live in files. Agents load only role card, current task, relevant project metadata, and relevant files. Prefer summaries/paths over pasted artifacts and avoid unnecessary handoffs.

14. Agent Role Cards

Atlas: control plane. Oracle: discovery engine. Forge: delivery engine. Sentinel: watchdog.

15. Capability Modes

Retained capability modes: ideation, research, architecture, implementation, review, release, ops, organisation. These are task stages/capability modes, not separate agents by default.

16. First Platform Components

Locked components: constructElement.js, notify.js, conn.php, dbFunc.php, prometheus-core.css, prometheus-theme-dark.css, prometheus-components.css. Register them in the Platform Catalogue.

17. Mission Control Future Requirement

Mission Control should later be rebuilt as the dashboard/control surface for task state, project state, agent state, stale tasks, metrics, platform catalogue, and Owner control actions. It should consume `/Prometheus/System` and `/Prometheus/Platform`.

18. Final Operating Summary

Prometheus v2 is a lean, low-token, practical execution system: Atlas controls work, Oracle informs work, Forge delivers work, Sentinel audits work.
