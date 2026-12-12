---
title: "lexxy-scoped-ar-lanes-skip-media-binaries"
status: in-progress
updated: 2026-12-11
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11364
claim: "2026-12-11T23:57:03Z"
assignee: "lexxy-scoped-ar-lanes-skip-media-binaries"
blocked-by: null
closed-reason: null
---

## Context

A PR whose diff touches only `packages/lexxy` fails Active Record SQLite Tests (1) and PostgreSQL Tests (1). First seen on trails#11364 (a two-line system-test change), run 48897545727, jobs 150380453633 and 150380453377.

The jobs run with `AR_SCOPE: packages/lexxy`. `.github/workflows/ci.yml:1357` (SQLite) and `:1724` (PostgreSQL) install `.github/actions/activestorage-media-binaries` only when `ar_scope == ''` or it contains `packages/activestorage`, so the step is skipped. `packages/lexxy/test/actiontext/blob.test.ts:30` and `:42` ("as_json includes preview URL" and "as_json includes preview URL includes script_name if present") need a PDF previewer (mutool or pdftoppm). Without one `blob.asJson()` has no `previewable`, and both fail with "expected undefined to be truthy".

`main` is green because an unscoped run installs the binaries. A rerun of a lexxy-scoped PR fails the same way.

## Acceptance criteria

- The SQLite and PostgreSQL lanes install the media binaries when `ar_scope` contains `packages/lexxy`, and any other scoped package whose tests need them (check which do).
- A PR scoped to `packages/lexxy` passes both lanes, with `blob.test.ts` unchanged and not skipped.
