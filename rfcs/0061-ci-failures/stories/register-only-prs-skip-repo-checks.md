---
title: "Repo Checks skips a PR that edits only the parity register"
status: in-progress
updated: 2026-12-17
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#11535
claim: "2026-12-17T17:58:36Z"
assignee: "activestorage-image-magick-svg-analyzer-test-times-out-at-5s"
blocked-by: null
closed-reason: null
---

## Context

`UNIT_TESTS_RE` (`scripts/ci/plan.mjs:63`) decides `unit_tests_affected`, which gates the `repo-checks` lane. It matches neither `parity/` nor the root `parity.config.ts`. With only `parity/unscoped.ts`, `parity/baseline.json` or `parity.config.ts` changed on a pull request, `gates()` answers `unit_tests_affected: "false"`.

So a PR that edits only the repo-wide register skips `packages/parity/test/unported-files.test.ts` and `packages/parity/test/unported-overmatch.test.ts`. The first one compares `parity/baseline.json` with `UNPORTED_FILES` (`unported-files.test.ts:125-147`), so a row dropped from one file and not the other reaches `main` unchecked.

trails#11415 fixed the same gap in `COMPARISON_RE`, for `unported-live-test.test.ts` only. No Rails counterpart: this is CI tooling.

## Acceptance criteria

- A pull request that changes only `parity/unscoped.ts`, `parity/baseline.json` or the root `parity.config.ts` runs Repo Checks, with `unported-files.test.ts` in the suites it runs.
- `scripts/ci/plan.test.mjs` covers each of the three paths, and fails without the change.
