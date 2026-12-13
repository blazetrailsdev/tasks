---
title: "bump-listen-to-3-10-0"
status: in-progress
updated: 2026-12-13
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11400
claim: "2026-12-13T15:30:18Z"
assignee: "bump-date-to-3-5-1"
blocked-by: null
closed-reason: null
---

## Context

RFC 0276 § 3. The `v8.1.4.1` `Gemfile.lock` resolves listen to 3.10.0; trails pins `v3.9.0` in `vendor/sources.ts`.
The owner ruled on 2026-12-12 that every dependent source moves to the lock's version.

- Target: tag `v3.10.0`, commit `2fa1a742d8c20cd3394d60f1c54dcbcd27b39ded` (confirmed with `git ls-remote --tags`).
- Dry run: `vendor/listen/bump-ledger/reports/listen-v3.9.0-v3.10.0.2026-12-12.json`.
- Compared Ruby: 16 files, +18/-29. Pins: 0 DRIFT, 0 STALE. Methods matched: 118/119 to 118/119.
- Tests: 0 added, 0 removed, 0 changed, 1 moved.
- Gates red at the target: none. Still red with the ledger seeded: none.

Shape: one PR, no ledger (`vendor/README.md`, "Minor and patch bumps"), with the pin floor as its first commit.

## Acceptance criteria

- [ ] The pin floor is retaken on `v3.9.0` first: `pnpm tsx packages/parity/lib/api-compare/body-pins.ts --pin-all --source listen`.
- [ ] `vendor/sources.ts` pins `v3.10.0`, the lockfile records the SHA above, and `pnpm vendor:recite --check` reports nothing.
- [ ] Every drifted or removed body is re-read against the new tree, converged and re-pinned; every red named above is fixed in the port, not baselined.
- [ ] Every added or changed upstream test is ported, or recorded as not ported with its reason.
- [ ] `pnpm parity:api` and `pnpm parity:test` deltas for listen are in the PR body and non-negative.
