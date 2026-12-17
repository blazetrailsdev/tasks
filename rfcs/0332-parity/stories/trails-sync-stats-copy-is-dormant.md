---
title: "trails' lib/sync-stats is a dormant copy of trailmap's live sync, and RFC 0285's contract tests pin the dormant one"
status: draft
updated: 2026-12-17
rfc: "0332-parity"
cluster: null
packages: []
deps:
  - trailmap-stats-sync-records-no-bump-history
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The live stats sync is trailmap's `StatsSyncJob` with its own copy of the sync
(`trailmap/lib/stats-sync/`). trails still carries the original in
`packages/parity/lib/sync-stats/`, behind `pnpm stats:sync`
(`package.json:123-124`, `packages/parity/lib/commands.ts:155`), with its cron
line commented out. The copies have drifted: trailmap#255, #259, #269 and #274
changed only trailmap's; trails#11288 changed only trails'.

RFC 0285 still calls `lib/sync-stats/` the sync the re-architecture must not
break (README § "The stats feed is scraped from log text"), and its contract
suite (`packages/parity/test/sync-stats/contract.test.ts`) pins trails' parsers.
So the contract tests can be green while trailmap's parsers, the ones that run,
fail on the same log. `stats-sync-reads-parity-stats-artifact` was already
retargeted to trailmap.

## Acceptance criteria

- [ ] RFC 0285 and its open stories that cite `lib/sync-stats/` as the live sync
      name trailmap's `lib/stats-sync/` instead.
- [ ] The contract fixtures (`packages/parity/test/sync-stats/fixtures/logs`) are
      checked against the parsers trailmap runs, so a log-text change that would
      break them fails a test.
- [ ] trails' writer half (`sync.ts`, `cron-wrapper.sh`, the `stats:sync` script
      and its `prestats:sync` build) is deleted, once
      `trailmap-stats-sync-records-no-bump-history` has moved or dropped the
      bump-history half. Only the parsers the contract suite needs remain.
- [ ] Nothing in `packages/parity/README.md`, `CONTRIBUTING.md` or `docs/` still
      tells a reader to run `pnpm stats:sync` in trails.
