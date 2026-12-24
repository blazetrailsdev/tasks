---
title: "Parity at 100%, README, and one run on MySQL"
status: in-progress
updated: 2026-12-24
rfc: "0420-strong-migrations-gem-port"
cluster: strong-migrations-close
packages: ["strong-migrations"]
deps:
  [
    "strong-migrations-checks-change-column-numeric-and-time",
    "strong-migrations-checks-add-column-and-default",
    "strong-migrations-safe-by-default-change-column-null",
    "strong-migrations-multiple-databases",
    "strong-migrations-exception-cleanup",
    "strong-migrations-install-generator",
  ]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11811
claim: "2026-12-24T18:29:23Z"
assignee: "strong-migrations-parity-closeout"
blocked-by: null
---

## Context

RFC § Verification and Open question 3. Upstream's `README.md` documents every check with
a bad and a good example.

## Acceptance criteria

- [ ] `pnpm parity:api --package strong-migrations` is 100% with one scoped skip and no baseline rows; `pnpm parity:test` matches all 239 tests.
- [ ] 205 tests run on PostgreSQL and 117 on MariaDB; the 23 that need Active Record 8.2 skip on both.
- [ ] The list of messages with no sample case is empty: 16 samples type-check and run, and `lockOption` is the only type-check-only case.
- [ ] The suite passes once against `mysql:8`, run by hand, with the totals in the PR body.
- [ ] The README covers each check in trails code, `safetyAssured`, `startAfter`, custom checks, the SQLite warning, and importing the package from `config/database.ts` for the `ar` command. Its code blocks are type-checked.
