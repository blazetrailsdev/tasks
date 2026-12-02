---
title: "ar-non-isolated-cases-remove-rerun"
status: claimed
updated: 2026-12-01
rfc: "0061-ci-failures"
cluster: null
packages: []
deps:
  - ar-shared-fork-leaked-transaction-writers
  - ar-shared-fork-remaining-rerun-families
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-01T23:26:57Z"
assignee: "activestorage-s3-compose-hang-root-cause"
blocked-by: null
closed-reason: null
---

## Context

`scripts/ci/ar-non-isolated-cases.sh` re-runs non-isolated AR files that fail in the shared fork and emits `::warning title=AR non-isolated re-run::`. trails#10919 removed `template-stamp.trails.test.ts` from `AR_ISOLATED_CASES` (`vitest.config.ts`) and rolls back leaked transactions at re-entry (`packages/activerecord/test/support/test-setup-dy.ts`). Remaining from `ar-non-isolated-cases-template-stamp-and-pg-transaction-leak` AC3.

## Acceptance criteria

- Collect a week of `AR non-isolated re-run` annotations from `main` (SQLite, PostgreSQL, MariaDB); fix each file named.
- After a week of zero re-runs, delete the re-run from `scripts/ci/ar-non-isolated-cases.sh`, so a non-isolated failure is a red.
