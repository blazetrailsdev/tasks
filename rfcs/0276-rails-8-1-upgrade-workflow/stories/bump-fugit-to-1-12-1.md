---
title: "bump-fugit-to-1-12-1"
status: done
updated: 2026-12-14
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps:
  - bump-et-orbi-to-1-4-0
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11422
claim: "2026-12-14T01:41:09Z"
assignee: "bump-fugit-to-1-12-1"
blocked-by: null
closed-reason: null
---

## Context

RFC 0276 § 3. The `v8.1.4.1` `Gemfile.lock` resolves fugit to 1.12.1; trails pins `v1.11.1` in `vendor/sources.ts`.
The owner ruled on 2026-12-12 that every dependent source moves to the lock's version.

- Target: tag `v1.12.1`, commit `970ad39bcd890b967edff875d4618b51444c6607` (confirmed with `git ls-remote --tags`).
- Dry run: `vendor/fugit/bump-ledger/reports/fugit-v1.11.1-v1.12.1.2026-12-12.json`.
- Compared Ruby: 4 files, +73/-35. Pins: 0 DRIFT, 0 STALE. Methods matched: 354/354 to 354/355.
- Tests: 19 added, 2 removed, 1 changed, 0 moved.
- Gates red at the target: Call-argument ratchet, Assertion-mismatch ratchet. Still red with the ledger seeded: Call-argument ratchet.

`fugit.gemspec:44` requires `et-orbi ~> 1.4`, so this waits on the et-orbi bump. New red: the local passed to `parse` in `cron.rb` `parse` is now named `s`.

Shape: one PR, no ledger (`vendor/README.md`, "Minor and patch bumps"), with the pin floor as its first commit.

## Acceptance criteria

- [ ] The pin floor is retaken on `v1.11.1` first: `pnpm tsx packages/parity/lib/api-compare/body-pins.ts --pin-all --source fugit`.
- [ ] `vendor/sources.ts` pins `v1.12.1`, the lockfile records the SHA above, and `pnpm vendor:recite --check` reports nothing.
- [ ] Every drifted or removed body is re-read against the new tree, converged and re-pinned; every red named above is fixed in the port, not baselined.
- [ ] Every added or changed upstream test is ported, or recorded as not ported with its reason.
- [ ] `pnpm parity:api` and `pnpm parity:test` deltas for fugit are in the PR body and non-negative.
