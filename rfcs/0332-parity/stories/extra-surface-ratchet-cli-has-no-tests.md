---
title: "lint-extra-surface-ratchet.ts has no test file: check ordering, tighten refusals and summary rendering are verified only by hand"
status: draft
updated: 2026-08-31
rfc: "0332-parity"
cluster: null
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 140
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`main()` in `packages/parity/lib/api-compare/lint-extra-surface-ratchet.ts` now takes its manifests as a
parameter, and
`packages/parity/test/api-compare/lint-extra-surface-ratchet.test.ts` covers the stale and redundant tag
failures and one grown pinned package. The marks still come from disk (`loadMarks()`), so the rest of
`main()` has no test.

## Acceptance criteria

- The marks can be injected too, with no change in behaviour.
- Tests cover: an unmeasured package reported before an unmarked one, and both before growth; an
  incomplete row and a stranded row; both `--tighten` refusal messages; the pinned and counted summary
  lines; and the result for a stale mark.
- A pinned package with a widened mark row still fails, because `taggedOnlyViolations` does not read the
  row.
