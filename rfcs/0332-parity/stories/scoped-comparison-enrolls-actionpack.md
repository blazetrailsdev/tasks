---
title: "scoped-comparison.sh compares actionpack under its four lib-path keys"
status: closed
updated: 2026-12-24
rfc: "0332-parity"
cluster: null
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Premise gone, checked on trails main (2198674e0d): `parity changed` runs an actionpack file under its four units (`packages/parity/lib/changed.ts:96`), with a test (`packages/parity/test/changed.test.ts:71-75`); `parity-scoped-verdicts-equal-full-verdicts` checks that each is green"
---

## Context

`pnpm vendor:fetch --print-lib-paths` keys actionpack's Rails sources as
`abstractcontroller`, `actioncontroller`, `actiondispatch` and
`actionpackversion`, never `actionpack`. `scripts/ci/scoped-comparison.sh`
looks up `.[$pkg]` by the `packages/<pkg>` directory name, so
`scoped-comparison.sh actionpack` exits 1 ("no vendored lib path"), and
`pnpm parity:changed` (`scripts/parity/changed.ts`, trails#10308) skips every
actionpack change. The full CI job compares actionpack, so only the local
scoped path misses it.

## Acceptance criteria

- `bash scripts/ci/scoped-comparison.sh actionpack` runs the gate stack over
  all four actionpack lib-path keys, and is green on a clean `main`.
- `pnpm parity:changed` runs it for an actionpack change instead of skipping.
- `scripts/parity/changed.test.ts` covers a package whose lib-path keys differ
  from its directory name.
