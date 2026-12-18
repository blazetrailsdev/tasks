---
title: "rails-8-1-4-1-activerecord-test-case-leak-check"
status: in-progress
updated: 2026-12-18
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps:
  - rails-8-1-4-1-activerecord-connection-pool-maintenance
deps-rfc: []
est-loc: null
priority: null
pr: trails#11542
claim: "2026-12-18T00:29:02Z"
assignee: "default-transformer-missing-gem-warning-per-app"
blocked-by: null
closed-reason: null
---

## Context

Split from `rails-8-1-4-1-activerecord-other-remainder` (RFC 0377).

`vendor/rails/v8.1.4.1/activerecord/test/cases/test_case_test.rb` adds
TestCaseLeakCheckTest > "check connection leaks does not report connections held for
reaper maintenance" (`:11-70`) and "... for async reaper maintenance" (`:72-`). Both call
`ActiveRecord::TestCase#check_connection_leaks`
(`vendor/rails/v8.1.4.1/activerecord/test/cases/test_case.rb:41-`), which trails' test
support does not port. The pool side exists (`reaperLock`, `_reaperLock` in
`packages/activerecord/lib/connection-adapters/abstract/connection-pool.ts:562`);
`checkout_for_maintenance` / `return_from_maintenance` / `sequential_maintenance` need checking.

## Acceptance criteria

- [ ] `check_connection_leaks` ported into activerecord's test-case support.
- [ ] Both tests ported under their Rails names in `packages/activerecord/test/cases/test-case.test.ts`, or the thread-dependent arm parked with a PERMANENT-SKIP citing CLAUDE.md.
