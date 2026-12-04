---
title: "Entry check: v8.0.5.2 is fully re-verified and a fresh v8.1.4.1 dry run is committed"
status: draft
updated: 2026-12-04
rfc: "0000-rails-8-1-upgrade-workflow"
cluster: entry
packages: [parity]
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § 1 and § 4 of RFC 0191 ("Entry criteria"). The flip starts from a base
with no open debt from the last bump: RFC 0191 closed 2026-12-04 with
`parity:api:pins` at 0 DRIFT / 0 STALE and its ledger deleted (trails#10917,
trails#11085). The dry run's figures go stale as `main` moves, so it is re-run
the day the flip starts.

## Acceptance criteria

- [ ] `pnpm parity:api:pins` reports 0 DRIFT and 0 STALE at `v8.0.5.2`, and
      no `vendor/rails/bump-ledger/rails.json` exists.
- [ ] `port-rails-8-0-5-2-tests-the-ledger-missed` and
      `activestorage-proxy-rotated-session-cookie-test` are closed, so
      `parity:test --missing` names no test 8.0.5.2 added.
- [ ] The `@inlinedFrom ActiveModel::Type::SerializeCastValue#initialize`
      segment in `NormalizedValueType`'s constructor
      (`packages/activerecord/lib/normalization.ts`) is handled so the
      candidate's `parity:api --calls` completes (8.1 removes that body);
      the 2026-12-04 dry run could not measure the call gates.
- [ ] `API_COMPARE_FORCE=1 pnpm parity:api --calls`, then
      `pnpm parity:bump:dry-run --source rails --ref v8.1.4.1`; the report is
      committed under `vendor/rails/bump-ledger/reports/`, and the RFC's § 2
      tables are updated from it if they moved.
