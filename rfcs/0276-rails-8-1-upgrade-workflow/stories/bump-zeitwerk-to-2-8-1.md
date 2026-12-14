---
title: "Bump zeitwerk to 2.8.1"
status: in-progress
updated: 2026-12-14
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 900
priority: null
pr: trails#11429
claim: "2026-12-14T13:51:25Z"
assignee: "bump-zeitwerk-to-2-8-1"
blocked-by: null
closed-reason: null
---

## Context

RFC 0276 § 3. The `v8.1.4.1` `Gemfile.lock` resolves zeitwerk to 2.8.1; trails pins `v2.7.3` in `vendor/sources.ts`.
The owner ruled on 2026-12-12 that every dependent source moves to the lock's version. zeitwerk was dry-run with the other sixteen but had no story.

- Target: tag `v2.8.1`, commit `14e41437ca8e2966e1afb5305385ee976da8b400` (confirmed with `git ls-remote --tags`).
- Dry run: `vendor/zeitwerk/bump-ledger/reports/zeitwerk-v2.7.3-v2.8.1.2026-12-12.json`.
- Compared Ruby: 16 files, +604/-372. Pins: 16 DRIFT, 0 STALE. Changed methods without a pin: 10. Methods matched: 210/210 to 193/221.
- Tests: 75 added, 16 removed, 1 changed, 0 moved.
- Gates red at the target: Body-pins gate, Call-mismatches ratchet, Call-argument ratchet, Extra-surface ratchet, Assertion-mismatch ratchet. Still red with the ledger seeded: Call-mismatches ratchet, Call-argument ratchet, Extra-surface ratchet.

Shape: decide it first, by `vendor/README.md`, "Minor and patch bumps". If the port fits one PR, there is no ledger and the pin floor is its first commit. If it does not, this story is the pin floor PR and the flip and burn-down are filed as their own stories, as `bump-mail-to-2-9-0` was split.

## Acceptance criteria

- [ ] The pin floor is retaken on `v2.7.3` first: `pnpm tsx packages/parity/lib/api-compare/body-pins.ts --pin-all --source zeitwerk`.
- [ ] `vendor/sources.ts` pins `v2.8.1`, the lockfile records the SHA above, and `pnpm vendor:recite --check` reports nothing.
- [ ] Every drifted or removed body is re-read against the new tree, converged and re-pinned; every red named above is fixed in the port, not baselined.
- [ ] Every added or changed upstream test is ported, or recorded as not ported with its reason.
- [ ] `pnpm parity:api` and `pnpm parity:test` deltas for zeitwerk are in the PR body and non-negative.
