---
title: "bump-libxml-ruby-to-6-0-0"
status: in-progress
updated: 2026-12-13
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11400
claim: "2026-12-13T15:30:18Z"
assignee: "bump-date-to-3-5-1"
blocked-by: null
closed-reason: null
---

## Context

RFC 0276 § 3. The `v8.1.4.1` `Gemfile.lock` resolves libxml-ruby to 6.0.0; trails pins `5.0.5` in `vendor/sources.ts`.
The owner ruled on 2026-12-12 that every dependent source moves to the lock's version.

- Target: tag `6.0.0`, commit `ef4b8eb4bce2306a817a6a7685f9e9a268bc1443` (confirmed with `git ls-remote --tags`).
- Dry run: `vendor/libxml-ruby/bump-ledger/reports/libxml-ruby-5.0.5-6.0.0.2026-12-12.json`.
- Compared Ruby: 9 files, +86/-141. Pins: 0 DRIFT, 0 STALE. Methods matched: 36/103 to 36/96.
- Tests: 10 added, 3 removed, 21 changed, 0 moved.
- Gates red at the target: none. Still red with the ledger seeded: none.

Shape: one PR, no ledger (`vendor/README.md`, "Minor and patch bumps"), with the pin floor as its first commit.

## Acceptance criteria

- [ ] The pin floor is retaken on `5.0.5` first: `pnpm tsx packages/parity/lib/api-compare/body-pins.ts --pin-all --source libxml-ruby`.
- [ ] `vendor/sources.ts` pins `6.0.0`, the lockfile records the SHA above, and `pnpm vendor:recite --check` reports nothing.
- [ ] Every drifted or removed body is re-read against the new tree, converged and re-pinned; every red named above is fixed in the port, not baselined.
- [ ] Every added or changed upstream test is ported, or recorded as not ported with its reason.
- [ ] `pnpm parity:api` and `pnpm parity:test` deltas for libxml-ruby are in the PR body and non-negative.
