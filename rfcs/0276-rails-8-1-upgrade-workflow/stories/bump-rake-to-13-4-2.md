---
title: "bump-rake-to-13-4-2"
status: done
updated: 2026-12-14
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11422
claim: "2026-12-14T01:41:09Z"
assignee: "bump-fugit-to-1-12-1"
blocked-by: null
closed-reason: null
---

## Context

RFC 0276 § 3. The `v8.1.4.1` `Gemfile.lock` resolves rake to 13.4.2; trails pins `v13.3.0` in `vendor/sources.ts`.
The owner ruled on 2026-12-12 that every dependent source moves to the lock's version.

- Target: tag `v13.4.2`, commit `503b8ec593c51289c09cc2a69a34af99d6198c6a` (confirmed with `git ls-remote --tags`).
- Dry run: `vendor/rake/bump-ledger/reports/rake-v13.3.0-v13.4.2.2026-12-12.json`.
- Compared Ruby: 10 files, +64/-69. Pins: 11 DRIFT, 3 STALE. Methods matched: 475/475 to 474/512.
- Tests: 10 added, 6 removed, 2 changed, 0 moved.
- Gates red at the target: Body-pins gate, Call-mismatches ratchet, Call-argument ratchet, Ruby-compat call ratchet, Missing-throw arm ratchet, Returns-block ratchet, Class-path table gate, Test comparison, Assertion-mismatch ratchet. Still red with the ledger seeded: Missing-throw arm ratchet.

38 methods upstream has at 13.4.2 are unmatched. The `@inventedArm if` receipt on `application.ts` `standardSystemDir` goes stale and is deleted.

Shape: one PR, no ledger (`vendor/README.md`, "Minor and patch bumps"), with the pin floor as its first commit.

## Acceptance criteria

- [ ] The pin floor is retaken on `v13.3.0` first: `pnpm tsx packages/parity/lib/api-compare/body-pins.ts --pin-all --source rake`.
- [ ] `vendor/sources.ts` pins `v13.4.2`, the lockfile records the SHA above, and `pnpm vendor:recite --check` reports nothing.
- [ ] Every drifted or removed body is re-read against the new tree, converged and re-pinned; every red named above is fixed in the port, not baselined.
- [ ] Every added or changed upstream test is ported, or recorded as not ported with its reason.
- [ ] `pnpm parity:api` and `pnpm parity:test` deltas for rake are in the PR body and non-negative.
