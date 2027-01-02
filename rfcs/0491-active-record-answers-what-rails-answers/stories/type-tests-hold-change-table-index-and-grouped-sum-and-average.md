---
title: "Type tests hold changeTable's index options and a grouped sum and average"
status: in-progress
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 5
priority: null
pr: trails#12200
claim: "2027-01-02T05:59:34Z"
assignee: "type-tests-hold-change-table-index-and-grouped-sum-and-average"
blocked-by: null
closed-reason: null
---

## Context

Trails#12200 typed migration options and grouped calculations, then dropped three type-test lines to stay under its size ceiling. Two of the stories it closes ask for that coverage: `migration-option-types-accept-what-rails-accepts` and `grouped-calculations-type-their-keys`. All three calls have the right type today; nothing holds them there.

- `packages/activerecord/dx-tests/migration-options.test-d.ts:109`, "takes what Rails takes as options": covers a column's `index` options in `createTable` and not in `changeTable`. Rails takes them in both (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/schema_definitions.rb:491`).
- `packages/activerecord/dx-tests/query-chaining.test-d.ts:175-199`, "a grouped calculation is a Hash keyed by group's arguments": covers `count`, `minimum` and `maximum`, and not `sum` or `average`. Rails answers a Hash for each (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation/calculations.rb`, `execute_grouped_calculation`).

## Acceptance criteria

- [ ] The migration test calls `await this.changeTable("x", (t) => t.string("e", { index: { unique: true } }))`
- [ ] The grouped test expects `byTitle.sum("id")` to be `Hash<string, number | bigint>` and `byTitle.average("id")` to be `Hash<string, unknown>`
- [ ] `pnpm test:types` passes
