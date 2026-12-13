---
title: "bump-rack-session-to-2-1-2"
status: in-progress
updated: 2026-12-13
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11402
claim: "2026-12-13T16:21:23Z"
assignee: "bump-marcel-to-1-1-1"
blocked-by: null
closed-reason: null
---

## Context

RFC 0276 § 3. The `v8.1.4.1` `Gemfile.lock` resolves rack-session to 2.1.2; trails pins `v2.1.1` in `vendor/sources.ts`.
The owner ruled on 2026-12-12 that every dependent source moves to the lock's version.

- Target: tag `v2.1.2`, commit `504367b59caf7ec78127785cc6351f46be14f8ca` (confirmed with `git ls-remote --tags`).
- Dry run: `vendor/rack-session/bump-ledger/reports/rack-session-v2.1.1-v2.1.2.2026-12-12.json`.
- Compared Ruby: 3 files, +350/-125. Pins: 7 DRIFT, 0 STALE. Methods matched: 98/98 to 98/104.
- Tests: 17 added, 13 removed, 1 changed, 3 moved.
- Gates red at the target: Body-pins gate, Extra-surface ratchet. Still red with the ledger seeded: Extra-surface ratchet.

New red: the `internal` extra-surface count goes 18 to 22, so four names trails marks internal are not credited at 2.1.2. List them with `pnpm parity:api:extra --package rack-session` after the flip and converge them; do not raise the mark.

Shape: one PR, no ledger (`vendor/README.md`, "Minor and patch bumps"), with the pin floor as its first commit.

## Acceptance criteria

- [ ] The pin floor is retaken on `v2.1.1` first: `pnpm tsx packages/parity/lib/api-compare/body-pins.ts --pin-all --source rack-session`.
- [ ] `vendor/sources.ts` pins `v2.1.2`, the lockfile records the SHA above, and `pnpm vendor:recite --check` reports nothing.
- [ ] Every drifted or removed body is re-read against the new tree, converged and re-pinned; every red named above is fixed in the port, not baselined.
- [ ] Every added or changed upstream test is ported, or recorded as not ported with its reason.
- [ ] `pnpm parity:api` and `pnpm parity:test` deltas for rack-session are in the PR body and non-negative.
