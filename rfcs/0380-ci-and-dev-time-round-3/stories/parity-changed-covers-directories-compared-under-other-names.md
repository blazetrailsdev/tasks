---
title: "parity:changed covers directories compared under other names"
status: done
updated: 2026-12-14
rfc: "0380-ci-and-dev-time-round-3"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11428
claim: "2026-12-14T14:27:47Z"
assignee: "convention-changes-name-the-constant-tables-they-may-stale"
blocked-by: null
closed-reason: null
---

## Context

`scripts/ci/scoped-comparison.sh <pkg>` takes one `packages/<pkg>` whose name is also its
compare key. Four directories are compared under other names, through
`PACKAGE_DIR_OVERRIDES` (`packages/parity/lib/api-compare/config.ts`): `actionpack`
(`actiondispatch`, `actioncontroller`, `abstractcontroller`, `actionpackversion`),
`html-sanitizer` (`rails-html-sanitizer`, `loofah`, `crass`, ...), `stimulus`
(`stimulus-rails`) and `turbo` (`turbo-rails`). `pnpm parity:changed` runs only the
naming-shape gate for them, and the pre-push hook prints that no scoped comparison covers
them (`comparedOnlyWhole`, `packages/parity/lib/pre-push.ts`).

## Acceptance criteria

- `pnpm parity:changed` runs the scoped gate stack for every unit of these four directories,
  or the story records why a unit cannot be compared alone and what it would cost to run
  the whole stack.
- The pre-push hook holds a push that changes one of them to the same rule as any other
  compared package, and `comparedOnlyWhole` is deleted.
