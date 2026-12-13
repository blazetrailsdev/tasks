---
title: "bump-marcel-to-1-1-1"
status: in-progress
updated: 2026-12-13
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11402
claim: "2026-12-13T16:21:23Z"
assignee: "bump-marcel-to-1-1-1"
blocked-by: null
closed-reason: null
---

## Context

RFC 0276 § 3. The `v8.1.4.1` `Gemfile.lock` resolves marcel to 1.1.1; trails pins `v1.0.4` in `vendor/sources.ts`.
The owner ruled on 2026-12-12 that every dependent source moves to the lock's version.

- Target: tag `v1.1.1`, commit `0a70010a2cf69b8a0d91cdcae9e93eb913a20285` (confirmed with `git ls-remote --tags`).
- Dry run: `vendor/marcel/bump-ledger/reports/marcel-v1.0.4-v1.1.1.2026-12-12.json`.
- Compared Ruby: 4 files, +243/-38. Pins: 0 DRIFT, 0 STALE. Methods matched: 32/32 to 32/32.
- Tests: 5 added, 1 removed, 0 changed, 0 moved.
- Gates red at the target: Call-argument ratchet. Still red with the ledger seeded: Call-argument ratchet.

New red: `magic_match` (`magic.ts`) now calls `encode(BINARY)`.

Shape: one PR, no ledger (`vendor/README.md`, "Minor and patch bumps"), with the pin floor as its first commit.

## Acceptance criteria

- [ ] The pin floor is retaken on `v1.0.4` first: `pnpm tsx packages/parity/lib/api-compare/body-pins.ts --pin-all --source marcel`.
- [ ] `vendor/sources.ts` pins `v1.1.1`, the lockfile records the SHA above, and `pnpm vendor:recite --check` reports nothing.
- [ ] Every drifted or removed body is re-read against the new tree, converged and re-pinned; every red named above is fixed in the port, not baselined.
- [ ] Every added or changed upstream test is ported, or recorded as not ported with its reason.
- [ ] `pnpm parity:api` and `pnpm parity:test` deltas for marcel are in the PR body and non-negative.
