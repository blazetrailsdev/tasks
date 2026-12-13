---
title: "bump-date-to-3-5-1"
status: in-progress
updated: 2026-12-13
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11400
claim: "2026-12-13T15:30:18Z"
assignee: "bump-date-to-3-5-1"
blocked-by: null
closed-reason: null
---

## Context

RFC 0276 § 3. The `v8.1.4.1` `Gemfile.lock` resolves date to 3.5.1; trails pins `v3.4.1` in `vendor/sources.ts`.
The owner ruled on 2026-12-12 that every dependent source moves to the lock's version.

- Target: tag `v3.5.1`, commit `2b5442d85a97859a680eb4be20c6e1a28f3af282` (confirmed with `git ls-remote --tags`).
- Dry run: `vendor/date/bump-ledger/reports/date-v3.4.1-v3.5.1.2026-12-12.json`.
- Compared Ruby: 1 files, +1/-1. Pins: 0 DRIFT, 0 STALE. Methods matched: 9/9 to 9/9.
- Tests: 2 added, 0 removed, 2 changed, 0 moved.
- Gates red at the target: Assertion-mismatch ratchet. Still red with the ledger seeded: none.

Shape: one PR, no ledger (`vendor/README.md`, "Minor and patch bumps"), with the pin floor as its first commit.

## Acceptance criteria

- [ ] The pin floor is retaken on `v3.4.1` first: `pnpm tsx packages/parity/lib/api-compare/body-pins.ts --pin-all --source date`.
- [ ] `vendor/sources.ts` pins `v3.5.1`, the lockfile records the SHA above, and `pnpm vendor:recite --check` reports nothing.
- [ ] Every drifted or removed body is re-read against the new tree, converged and re-pinned; every red named above is fixed in the port, not baselined.
- [ ] Every added or changed upstream test is ported, or recorded as not ported with its reason.
- [ ] `pnpm parity:api` and `pnpm parity:test` deltas for date are in the PR body and non-negative.
