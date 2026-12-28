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

`examples/twitter-clone` is not covered. Its `typecheck` script is gone, and its `build` and `pretest`
both run `trails build --no-check` (`examples/twitter-clone/package.json`), so a type error in the app
is green everywhere.

## Acceptance criteria

- `examples/twitter-clone` has a `typecheck` script (`trails build`, as `examples/electron-writebook`
  has), so `pnpm examples:typecheck` covers it.
- A type error added to the app turns that CI step red.
