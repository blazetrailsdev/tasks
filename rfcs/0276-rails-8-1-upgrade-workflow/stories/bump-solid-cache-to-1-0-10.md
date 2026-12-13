---
title: "bump-solid-cache-to-1-0-10"
status: in-progress
updated: 2026-12-13
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#11400
claim: "2026-12-13T15:30:18Z"
assignee: "bump-date-to-3-5-1"
blocked-by: null
closed-reason: null
---

## Context

RFC 0276 § 3. The `v8.1.4.1` `Gemfile.lock` resolves solid_cache to 1.0.10; trails pins `v1.0.9` in `vendor/sources.ts`.
The owner ruled on 2026-12-12 that every dependent source moves to the lock's version.

- Target: tag `v1.0.10`, commit `004e1011d4bef9f77a5701ce8a4051d14ecd7b8e` (confirmed with `git ls-remote --tags`).
- Dry run: `vendor/solid_cache/bump-ledger/reports/solid_cache-v1.0.9-v1.0.10.2026-12-12.json`.
- Compared Ruby: 1 files, +1/-1. Pins: 0 DRIFT, 0 STALE. Methods matched: 253/253 to 253/253.
- Tests: 0 added, 0 removed, 0 changed, 0 moved.
- Gates red at the target: none. Still red with the ledger seeded: none.

Shape: one PR, no ledger (`vendor/README.md`, "Minor and patch bumps"), with the pin floor as its first commit.

## Acceptance criteria

- [ ] The pin floor is retaken on `v1.0.9` first: `pnpm tsx packages/parity/lib/api-compare/body-pins.ts --pin-all --source solid_cache`.
- [ ] `vendor/sources.ts` pins `v1.0.10`, the lockfile records the SHA above, and `pnpm vendor:recite --check` reports nothing.
- [ ] Every drifted or removed body is re-read against the new tree, converged and re-pinned; every red named above is fixed in the port, not baselined.
- [ ] Every added or changed upstream test is ported, or recorded as not ported with its reason.
- [ ] `pnpm parity:api` and `pnpm parity:test` deltas for solid_cache are in the PR body and non-negative.
