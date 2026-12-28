---
title: "extract-ts-api's two cache keys have no test that each input is folded in"
status: closed
updated: 2026-12-28
rfc: "0332-parity"
packages: [scripts]
cluster: null
deps: []
deps-rfc: []
est-loc: 80
priority: 10
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Obsolete: the four hand-folded key inputs are gone. extract-ts-api.ts builds the local and the shared key through one function, lockfile.entryKey, and every other input is recorded in the entry and compared by currentInputs (consulted-declarations.ts). packages/parity/test/api-compare/consulted-declarations.test.ts and lockfile-keys.test.ts run extraction, recording and serving end to end over a fixture tree and check that a changed input is not served. Not covered: the serve loop in extract-ts-api.ts itself is not driven by a test. Checked at dfe898c189."
---

## Context

`scripts/api-compare/shared-cache.ts` now has four cache-key inputs — the
package fingerprint, the resolved read-set, `resolutionShapeKey`, and (PR #5420)
`dependencyKey`. Each is unit-tested in `shared-cache.test.ts`, but nothing
tests that `extract-ts-api.ts` actually FOLDS them into the two keys it builds:
the local `fingerprint` (`extract-ts-api.ts`, the `hashParts([...])` call) and
the shared `contentKey`.

That wiring is exactly where the bug class lives. `api-compare-cached-vs-fresh-
extraction-divergence` and this story both existed because a key input was
computed but not consulted; a unit test on the input alone cannot catch it. The wiring
in PR #5420 was verified by hand — append a line to `pnpm-lock.yaml`, confirm
0 of 13 packages serve from cache, restore it, confirm 13 of 13 — which is
repeatable but not repeated.

## Acceptance criteria

- A test drives the key-building path in `extract-ts-api.ts` (extracted into a
  testable helper if that is the cheapest seam) and asserts that changing EACH
  of the four inputs changes both the local fingerprint and the shared content
  key.
- A key input that is computed but dropped from either key fails the test.
- No full extraction in the test — key construction only, so it stays a unit
  test.

## Path refresh — 2026-08-17

Citations in this body predate the RFC 0092 `parity:*` consolidation, which moved
several modules out of `scripts/api-compare/` into `scripts/parity/`. Verified
current locations:

- `scripts/api-compare/shared-cache.ts` -> `scripts/parity/shared-cache.ts`

## Re-verified 2026-08-17 (ready sweep)

`shared-cache.ts` moved to `scripts/parity/shared-cache.ts`; `extract-ts-api.ts`
stayed in `scripts/api-compare/`. The untested folding of cache-key inputs is
unchanged.
