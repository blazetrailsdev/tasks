---
title: "Run examples/twitter-clone's typecheck in CI so the trails-tsc bin can't silently regress"
status: ready
updated: 2026-09-04
rfc: "0332-parity"
cluster: null
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 60
priority: 60
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

CI runs `pnpm examples:typecheck` (`.github/workflows/ci.yml:256-258`), which type-checks every example
whose `package.json` has a `typecheck` script (`scripts/examples-typecheck.sh`). That settles two of the
original points: a new example joins by adding the script, and `browser-sqlite`, `chat` and
`react-native-notes` exercise the `trails-tsc` bin.

`examples/twitter-clone` is only partly covered. Since trails#12011 its `typecheck` script is
`trails build --no-check && trails-tsc --schema db/schema.ts --noEmit`. `--no-check` does not write
`.trails/routes-augmentation.d.ts`, so the first `.ts` file in the app that calls a route helper will
fail the script on a clean checkout. The full `trails build` still reports 77 errors in the devise
views, tracked by `devise-view-helpers-untyped-in-app-views` and `devise-per-mapping-helpers-untyped`.

## Acceptance criteria

- `examples/twitter-clone`'s `typecheck` script is a full `trails build` (as `examples/electron-writebook`
  has), so `pnpm examples:typecheck` covers it.
- A type error added to the app turns that CI step red.
