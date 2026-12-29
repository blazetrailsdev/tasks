---
title: "chatter example typechecks clean; drop --no-check from its Procfile"
status: in-progress
updated: 2026-12-29
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#12011
claim: "2026-12-29T04:15:59Z"
assignee: "add-delivery-method-is-callable-on-a-subclass"
blocked-by: null
closed-reason: null
---

## Context

trails#10993 moved the chatter example's view watcher onto `bin/trails build`,
but `examples/chatter/Procfile.dev:2` had to keep `--no-check`
(`views: bin/trails build --watch --no-check`): the example does not typecheck,
so a checking build exits non-zero before the views are written. The errors
predate that PR. `examples/electron-writebook/package.json`'s `build:views`
carries the same flag for the same reason, tracked by
`electron-writebook-typecheck-clean`.

A generated app's `Procfile.dev` runs `types: bin/trails build --watch` with
the check on
(`packages/trailties/lib/generators/trails/app/templates/Procfile.dev.tt`), so
an example that needs `--no-check` no longer shows what a real app runs.

## Acceptance criteria

- `bin/trails build` in `examples/chatter` exits 0 with the typecheck on.
- `examples/chatter/Procfile.dev` runs `bin/trails build --watch` with no
  `--no-check`.
- The errors are fixed in the example or in the framework types they expose,
  never by a cast, an `any`, or a `@ts-expect-error`.
