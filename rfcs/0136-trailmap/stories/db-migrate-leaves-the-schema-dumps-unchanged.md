---
title: "trailmap: db:migrate rewrites the committed schema dumps to Schema.get(8.1)"
status: draft
updated: 2026-12-29
rfc: "0136-trailmap"
cluster: null
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm db:migrate` rewrites two committed files with no migration pending. On `@blazetrails/*` alpha0.19 the dumper writes `Schema.get(8.1)`, and `db/schema.ts:16` and `db/hub_schema.ts:16` on main say `Schema.get(8)`. Everyone who migrates gets a dirty tree, and the change is easy to commit by accident (it happened while working on trailmap#309 and was reverted).

## Acceptance criteria

- `pnpm db:migrate` on a clean checkout of main, with a current hub, leaves `git status` clean.
- CI fails when a committed schema dump differs from what `db:migrate` writes, so the next trails bump carries its own dump change.
