---
title: "Delete the writer half of trails' dormant copy of the stats sync"
status: ready
updated: 2026-12-24
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps:
  - trailmap-stats-sync-records-no-bump-history
  - stats-feed-pinned-to-the-parsers-trailmap-runs
deps-rfc: []
est-loc: 300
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

The parsers and the contract suite are `stats-feed-pinned-to-the-parsers-trailmap-runs`: it makes trails'
parser files equal to trailmap's and tests CI against them. This story comes after it and deletes what
the contract suite does not need.

## Acceptance criteria

- [ ] trails' writer half (`sync.ts`, `cron-wrapper.sh`, the `stats:sync` script
      and its `prestats:sync` build) is deleted, once
      `trailmap-stats-sync-records-no-bump-history` has moved or dropped the
      bump-history half. Only the parsers the contract suite needs remain, and
      that suite still passes.
- [ ] Nothing in `packages/parity/README.md`, `CONTRIBUTING.md` or `docs/` still
      tells a reader to run `pnpm stats:sync` in trails.
