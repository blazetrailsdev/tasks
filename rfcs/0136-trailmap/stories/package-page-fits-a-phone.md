---
title: "The package page fits a 390px screen"
status: draft
updated: 2026-12-26
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

At a 390px viewport `/packages/activerecord` is 597px wide, so the whole page scrolls sideways. This was measured on the live site on 2026-12-26 (`document.documentElement.scrollWidth`), and `/packages` itself fits. The first elements past the edge are in the "Parity config" card: the `code.muted` checkout path (`/home/dean/.../packages/activerecord/parity.config.ts`), which does not wrap, and the `table.pkg-table` below it. The views are under `app/views/packages/`, and the Rails twin's are under `rails/app/views/packages/`.

## Acceptance criteria

- [ ] At 390px, `scrollWidth` equals 390 on `/packages/activerecord` in both apps.
- [ ] The path wraps, and the units table scrolls inside its own card.
- [ ] The page is unchanged at 1400px.
