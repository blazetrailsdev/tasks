---
title: "Entry check: v8.0.5.2 is fully re-verified and a fresh v8.1.4.1 dry run is committed"
status: claimed
updated: 2026-12-07
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: entry
packages: [parity]
deps:
  - bump-ledger-covers-the-8-1-row-shapes
  - bump-dry-run-survives-unpaired-inlined-from
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: "2026-12-07T19:24:18Z"
assignee: "call-args-naming-trailties-rest"
blocked-by: null
closed-reason: null
---

## Context

This RFC § 1 and RFC 0191 § 4 ("Entry criteria"). The flip starts from a base
with no open debt from the last bump: RFC 0191 closed 2026-12-04 with
`parity:api:pins` at 0 DRIFT / 0 STALE and its ledger deleted (trails#10917,
trails#11085). The dry run's figures go stale as `main` moves, so it is re-run
the day the flip starts.

## Acceptance criteria

- [ ] `pnpm parity:api:pins` reports 0 DRIFT and 0 STALE at `v8.0.5.2`, and
      neither `vendor/rails/bump-ledger/rails.json` nor
      `rails.tests.json` exists.
- [ ] `port-rails-8-0-5-2-tests-the-ledger-missed` and
      `activestorage-proxy-rotated-session-cookie-test` are closed, so
      `parity:test --missing` names no test 8.0.5.2 added.
- [ ] `API_COMPARE_FORCE=1 pnpm parity:api --calls`, then
      `pnpm parity:bump:dry-run --source rails --ref v8.1.4.1`; the report is
      committed under `vendor/rails/bump-ledger/reports/`, every call-derived
      gate is measured, and the RFC's § 2 tables are updated from it.
