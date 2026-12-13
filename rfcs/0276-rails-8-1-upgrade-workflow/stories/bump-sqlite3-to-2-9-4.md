---
title: "bump-sqlite3-to-2-9-4"
status: in-progress
updated: 2026-12-13
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11400
claim: "2026-12-13T15:30:18Z"
assignee: "bump-date-to-3-5-1"
blocked-by: null
closed-reason: null
---

## Context

RFC 0276 § 3. The `v8.1.4.1` `Gemfile.lock` resolves sqlite3 to 2.9.4; trails pins `v2.7.3` in `vendor/sources.ts`.
The owner ruled on 2026-12-12 that every dependent source moves to the lock's version.

- Target: tag `v2.9.4`, commit `ae58899a84b42696291d7c9db544b027e7b6c517` (confirmed with `git ls-remote --tags`).
- Dry run: `vendor/sqlite3/bump-ledger/reports/sqlite3-v2.7.3-v2.9.4.2026-12-12.json`.
- Compared Ruby: 1 files, +1/-1. Pins: 0 DRIFT, 0 STALE. Methods matched: 306/306 to 306/306.
- Tests: 1 added, 0 removed, 0 changed, 0 moved.
- Gates red at the target: none. Still red with the ledger seeded: none.

Shape: one PR, no ledger (`vendor/README.md`, "Minor and patch bumps"), with the pin floor as its first commit.

## Acceptance criteria

- [ ] The pin floor is retaken on `v2.7.3` first: `pnpm tsx packages/parity/lib/api-compare/body-pins.ts --pin-all --source sqlite3`.
- [ ] `vendor/sources.ts` pins `v2.9.4`, the lockfile records the SHA above, and `pnpm vendor:recite --check` reports nothing.
- [ ] Every drifted or removed body is re-read against the new tree, converged and re-pinned; every red named above is fixed in the port, not baselined.
- [ ] Every added or changed upstream test is ported, or recorded as not ported with its reason.
- [ ] `pnpm parity:api` and `pnpm parity:test` deltas for sqlite3 are in the PR body and non-negative.
