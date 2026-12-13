---
title: "bump-pg-to-1-6-3"
status: in-progress
updated: 2026-12-13
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: trails#11400
claim: "2026-12-13T15:30:18Z"
assignee: "bump-date-to-3-5-1"
blocked-by: null
closed-reason: null
---

## Context

RFC 0276 § 3. The `v8.1.4.1` `Gemfile.lock` resolves pg to 1.6.3; trails pins `v1.6.2` in `vendor/sources.ts`.
The owner ruled on 2026-12-12 that every dependent source moves to the lock's version.

- Target: tag `v1.6.3`, commit `d4539c25dcc89d47088e1423f8d1915c041920f5` (confirmed with `git ls-remote --tags`).
- Dry run: `vendor/pg/bump-ledger/reports/pg-v1.6.2-v1.6.3.2026-12-12.json`.
- Compared Ruby: 1 files, +1/-1. Pins: 0 DRIFT, 0 STALE. Methods matched: 120/120 to 120/120.
- Tests: 2 added, 0 removed, 1 changed, 0 moved.
- Gates red at the target: none. Still red with the ledger seeded: none.

Shape: one PR, no ledger (`vendor/README.md`, "Minor and patch bumps"), with the pin floor as its first commit.

## Acceptance criteria

- [ ] The pin floor is retaken on `v1.6.2` first: `pnpm tsx packages/parity/lib/api-compare/body-pins.ts --pin-all --source pg`.
- [ ] `vendor/sources.ts` pins `v1.6.3`, the lockfile records the SHA above, and `pnpm vendor:recite --check` reports nothing.
- [ ] Every drifted or removed body is re-read against the new tree, converged and re-pinned; every red named above is fixed in the port, not baselined.
- [ ] Every added or changed upstream test is ported, or recorded as not ported with its reason.
- [ ] `pnpm parity:api` and `pnpm parity:test` deltas for pg are in the PR body and non-negative.
