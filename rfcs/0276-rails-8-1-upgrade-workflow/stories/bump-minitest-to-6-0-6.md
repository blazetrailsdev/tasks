---
title: "bump-minitest-to-6-0-6"
status: in-progress
updated: 2026-12-13
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11400
claim: "2026-12-13T15:30:18Z"
assignee: "bump-date-to-3-5-1"
blocked-by: null
closed-reason: null
---

## Context

RFC 0276 § 3. The `v8.1.4.1` `Gemfile.lock` resolves minitest to 6.0.6; trails pins `v6.0.0` in `vendor/sources.ts`.
The owner ruled on 2026-12-12 that every dependent source moves to the lock's version.

- Target: tag `v6.0.6`, commit `f6180b07ea6e8504a71d220246da0875f392c51c` (confirmed with `git ls-remote --tags`).
- Dry run: `vendor/minitest/bump-ledger/reports/minitest-v6.0.0-v6.0.6.2026-12-12.json`.
- Compared Ruby: 0 files, +0/-0. Pins: 0 DRIFT, 0 STALE. Methods matched: none compared.
- Tests: 0 added, 0 removed, 0 changed, 0 moved.
- Gates red at the target: none. Still red with the ledger seeded: none.

trails compares only minitest's read anchors, so no compared unit moves. `vendor/sources.ts` ties this ref to `packages/parity/lib/pipeline/schema/ruby/Gemfile.lock:32`; move that pin in the same PR, and re-read the `gem/path.rb:LINE` citations in `activesupport/lib/testing/assertions.ts`.

Shape: one PR, no ledger (`vendor/README.md`, "Minor and patch bumps"), with the pin floor as its first commit.

## Acceptance criteria

- [ ] The pin floor is retaken on `v6.0.0` first: `pnpm tsx packages/parity/lib/api-compare/body-pins.ts --pin-all --source minitest`.
- [ ] `vendor/sources.ts` pins `v6.0.6`, the lockfile records the SHA above, and `pnpm vendor:recite --check` reports nothing.
- [ ] Every drifted or removed body is re-read against the new tree, converged and re-pinned; every red named above is fixed in the port, not baselined.
- [ ] Every added or changed upstream test is ported, or recorded as not ported with its reason.
- [ ] `pnpm parity:api` and `pnpm parity:test` deltas for minitest are in the PR body and non-negative.
