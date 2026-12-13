---
title: "bump-et-orbi-to-1-4-0"
status: in-progress
updated: 2026-12-13
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11400
claim: "2026-12-13T15:30:18Z"
assignee: "bump-date-to-3-5-1"
blocked-by: null
closed-reason: null
---

## Context

RFC 0276 § 3. The `v8.1.4.1` `Gemfile.lock` resolves et-orbi to 1.4.0; trails pins `v1.2.11` in `vendor/sources.ts`.
The owner ruled on 2026-12-12 that every dependent source moves to the lock's version.

- Target: tag `v1.4.0`, commit `307de7519defff5b8a674201d3c4a99998022351` (confirmed with `git ls-remote --tags`).
- Dry run: `vendor/et-orbi/bump-ledger/reports/et-orbi-v1.2.11-v1.4.0.2026-12-12.json`.
- Compared Ruby: 4 files, +90/-33. Pins: 0 DRIFT, 0 STALE. Methods matched: 110/110 to 110/115.
- Tests: 156 added, 149 removed, 0 changed, 0 moved.
- Gates red at the target: Call-mismatches ratchet, Extra-surface ratchet. Still red with the ledger seeded: Call-mismatches ratchet.

  1.4.0 moves its tests from `spec/` to `test/` (Proba, `*_test.rb`), so every one of the 149 old tests reads as removed and 156 as added, and the source entry's `testPath: "spec"` in `vendor/sources.ts` must become `test`. The dry run was made with a `spec` link to `test` in a throwaway worktree. New red: `time.rb` `rday` calls `make_time` and `strftime` in another order.

Shape: one PR, no ledger (`vendor/README.md`, "Minor and patch bumps"), with the pin floor as its first commit.

## Acceptance criteria

- [ ] The pin floor is retaken on `v1.2.11` first: `pnpm tsx packages/parity/lib/api-compare/body-pins.ts --pin-all --source et-orbi`.
- [ ] `vendor/sources.ts` pins `v1.4.0`, the lockfile records the SHA above, and `pnpm vendor:recite --check` reports nothing.
- [ ] Every drifted or removed body is re-read against the new tree, converged and re-pinned; every red named above is fixed in the port, not baselined.
- [ ] Every added or changed upstream test is ported, or recorded as not ported with its reason.
- [ ] `pnpm parity:api` and `pnpm parity:test` deltas for et-orbi are in the PR body and non-negative.
