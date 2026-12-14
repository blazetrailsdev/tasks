---
title: "bump-thor-to-1-5-0"
status: in-progress
updated: 2026-12-14
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11427
claim: "2026-12-14T13:03:43Z"
assignee: "bump-thor-to-1-5-0"
blocked-by: null
closed-reason: null
---

## Context

RFC 0276 § 3. The `v8.1.4.1` `Gemfile.lock` resolves thor to 1.5.0; trails pins `v1.4.0` in `vendor/sources.ts`.
The owner ruled on 2026-12-12 that every dependent source moves to the lock's version.

- Target: tag `v1.5.0`, commit `6a680f2f929cc24d61b81197e113066aa18c8fbb` (confirmed with `git ls-remote --tags`).
- Dry run: `vendor/thor/bump-ledger/reports/thor-v1.4.0-v1.5.0.2026-12-12.json`.
- Compared Ruby: 5 files, +54/-10. Pins: 6 DRIFT, 0 STALE. Methods matched: 505/505 to 505/510.
- Tests: 25 added, 0 removed, 0 changed, 0 moved.
- Gates red at the target: Body-pins gate, Call-mismatches ratchet, Missing-throw arm ratchet. Still red with the ledger seeded: none.

Shape: one PR, no ledger (`vendor/README.md`, "Minor and patch bumps"), with the pin floor as its first commit.

## Acceptance criteria

- [ ] The pin floor is retaken on `v1.4.0` first: `pnpm tsx packages/parity/lib/api-compare/body-pins.ts --pin-all --source thor`.
- [ ] `vendor/sources.ts` pins `v1.5.0`, the lockfile records the SHA above, and `pnpm vendor:recite --check` reports nothing.
- [ ] Every drifted or removed body is re-read against the new tree, converged and re-pinned; every red named above is fixed in the port, not baselined.
- [ ] Every added or changed upstream test is ported, or recorded as not ported with its reason.
- [ ] `pnpm parity:api` and `pnpm parity:test` deltas for thor are in the PR body and non-negative.
