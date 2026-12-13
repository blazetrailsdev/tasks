---
title: "bump-jbuilder-to-2-15-0"
status: in-progress
updated: 2026-12-13
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11400
claim: "2026-12-13T15:30:18Z"
assignee: "bump-date-to-3-5-1"
blocked-by: null
closed-reason: null
---

## Context

RFC 0276 § 3. The `v8.1.4.1` `Gemfile.lock` resolves jbuilder to 2.15.0; trails pins `v2.14.1` in `vendor/sources.ts`.
The owner ruled on 2026-12-12 that every dependent source moves to the lock's version.

- Target: tag `v2.15.0`, commit `018083d55f933c2a1d58929600799724462476e6` (confirmed with `git ls-remote --tags`).
- Dry run: `vendor/jbuilder/bump-ledger/reports/jbuilder-v2.14.1-v2.15.0.2026-12-12.json`.
- Compared Ruby: 3 files, +20/-23. Pins: 0 DRIFT, 0 STALE. Methods matched: 86/86 to 85/88.
- Tests: 6 added, 1 removed, 2 changed, 0 moved.
- Gates red at the target: Assertion-mismatch ratchet. Still red with the ledger seeded: none.

Shape: one PR, no ledger (`vendor/README.md`, "Minor and patch bumps"), with the pin floor as its first commit.

## Acceptance criteria

- [ ] The pin floor is retaken on `v2.14.1` first: `pnpm tsx packages/parity/lib/api-compare/body-pins.ts --pin-all --source jbuilder`.
- [ ] `vendor/sources.ts` pins `v2.15.0`, the lockfile records the SHA above, and `pnpm vendor:recite --check` reports nothing.
- [ ] Every drifted or removed body is re-read against the new tree, converged and re-pinned; every red named above is fixed in the port, not baselined.
- [ ] Every added or changed upstream test is ported, or recorded as not ported with its reason.
- [ ] `pnpm parity:api` and `pnpm parity:test` deltas for jbuilder are in the PR body and non-negative.
