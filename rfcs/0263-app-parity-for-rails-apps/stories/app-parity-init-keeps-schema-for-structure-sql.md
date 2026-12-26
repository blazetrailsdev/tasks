---
title: "trails-parity init keeps the schema surface for a structure.sql app"
status: closed
updated: 2026-12-26
rfc: "0263-app-parity-for-rails-apps"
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
closed-reason: "FALSIFIED: the app-parity-init story's acceptance criteria specify that init leaves schema off for a structure.sql app, so the behaviour is intended, and init prints a note that says why."
---

## Context

`trails-parity` has two answers for a Rails app that keeps `db/structure.sql`:

- `compareSchema` (`packages/app-parity/lib/schema.ts:338`) returns an `unsupported` file result, so an app whose config names no `surfaces` prints `schema surface unsupported (structure.sql)`.
- `detectLayout` (`packages/app-parity/lib/init.ts:27`) leaves `schema` out of `surfaces` for the same app. `resolveLevels` then disables the level, and `levelLine` (`packages/app-parity/lib/report.ts`) checks `disabled` first, so an app configured by `init` prints `schema: disabled (0263 surfaces), 0 excluded`.

The two landed in separate PRs: `init` in trails#11867, before the surface existed, and the surface in trails#11880. `packages/app-parity/test/init.test.ts:49` asserts that `init` turns the surface off.

This is parity tooling with no Rails counterpart, so there is no Rails method to converge on.

## Acceptance criteria

- `init` on an app with `db/structure.sql` and no `db/schema.rb` lists `schema` in `surfaces`, and its note says the file is not supported yet instead of that the surface is off.
- Running `trails-parity` with that generated config prints `schema surface unsupported (structure.sql)`.
- `init.test.ts` asserts both, and an app with neither file still gets no `schema` surface.
