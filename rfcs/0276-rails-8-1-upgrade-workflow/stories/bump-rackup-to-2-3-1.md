---
title: "bump-rackup-to-2-3-1"
status: in-progress
updated: 2026-12-13
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11402
claim: "2026-12-13T16:21:23Z"
assignee: "bump-marcel-to-1-1-1"
blocked-by: null
closed-reason: null
---

## Context

RFC 0276 § 3. The `v8.1.4.1` `Gemfile.lock` resolves rackup to 2.3.1; trails pins `v2.2.1` in `vendor/sources.ts`.
The owner ruled on 2026-12-12 that every dependent source moves to the lock's version.

- Target: tag `v2.3.1`, commit `f3fa1d6ada90e9e7aa1f712488ddde87ea2a2075` (confirmed with `git ls-remote --tags`).
- Dry run: `vendor/rackup/bump-ledger/reports/rackup-v2.2.1-v2.3.1.2026-12-12.json`.
- Compared Ruby: 3 files, +43/-9. Pins: 0 DRIFT, 0 STALE. Methods matched: 51/51 to 51/51.
- Tests: 1 added, 0 removed, 0 changed, 0 moved.
- Gates red at the target: none. Still red with the ledger seeded: none.

Shape: one PR, no ledger (`vendor/README.md`, "Minor and patch bumps"), with the pin floor as its first commit.

## Acceptance criteria

- [ ] The pin floor is retaken on `v2.2.1` first: `pnpm tsx packages/parity/lib/api-compare/body-pins.ts --pin-all --source rackup`.
- [ ] `vendor/sources.ts` pins `v2.3.1`, the lockfile records the SHA above, and `pnpm vendor:recite --check` reports nothing.
- [ ] Every drifted or removed body is re-read against the new tree, converged and re-pinned; every red named above is fixed in the port, not baselined.
- [ ] Every added or changed upstream test is ported, or recorded as not ported with its reason.
- [ ] `pnpm parity:api` and `pnpm parity:test` deltas for rackup are in the PR body and non-negative.
