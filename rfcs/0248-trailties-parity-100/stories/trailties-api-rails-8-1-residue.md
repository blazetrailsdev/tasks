---
title: "trailties: close the 11 API and 2 inheritance misses (Rails 8.1 bump)"
status: in-progress
updated: 2026-12-18
rfc: "0248-trailties-parity-100"
cluster: api-residuals
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11564
claim: "2026-12-18T22:20:21Z"
assignee: "actionpack-loads-actionview-only-at-call-time"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api -- --package trailties --missing --arity --inheritance` on trails `3136611dbf` reports 1797/1808
methods and 130/132 inheritance. The Rails 8.1.4.1 bump added most of these misses:

- `code_statistics.rb` → `code-statistics.ts`: `pattern`, `pattern=` and `pattern?`, each missing twice (6).
- `test_unit/runner.rb` → `test-unit/runner.ts`: `load_test_files`, missing twice (2).
- `rails.rb` → `trails.ts`: `app_class` (`appClass`), `app_class=` (`setAppClass`) and `initialize!` (`initializeBang`) (3).
- Inheritance: `rack/logger.ts:Logger` has no superclass, where Rails' `Rails::Rack::Logger < ActiveSupport::LogSubscriber`.
- Inheritance: `trailties/global-id.ts:GlobalID` is reported as `class missing`.

Port each member at its Rails name from `vendor/rails/v8.1.4.1/railties/lib/rails/`. If the tool is wrong about a row
(for example, the member exists under another spelling), fix the matching or receipt the row `PERMANENT:` citing a
CLAUDE.md section. Never add a stub only to satisfy the tool.

## Acceptance criteria

- [ ] `parity:api` reports trailties Miss 0, inheritance 100% and arity 100%.
