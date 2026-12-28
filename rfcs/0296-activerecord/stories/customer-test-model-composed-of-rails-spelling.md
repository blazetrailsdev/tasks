---
title: "Customer's composed_of declarations spell out mappings Rails infers (gpsLocation)"
status: blocked
updated: 2026-11-16
rfc: "0296-activerecord"
cluster: null
packages:
  - "activerecord"
deps:
  - composed-of-converter-symbol-arm
  - composed-of-constructor-option-key
deps-rfc: []
est-loc: 60
priority: 88
pr: null
claim: "2026-11-16T00:06:39Z"
assignee: "query-assertions-keyword-arg-and-materialize-transactions"
blocked-by: "Rails' inferred composed_of mapping [name, name] reads the gps_location column only because the part name and column share one snake_case spelling; trails parts are camelCase (gpsLocation) while columns stay snake_case, so dropping the mapping reds 4 aggregations tests (inferred mapping, allow nil gps set to nil, ...). Waits on an attribute-naming decision for composed_of part/column names."
closed-reason: null
---

## Context

Surfaced landing PR #6828 (`composed-of-local-derivations`, RFC 0099), which
made `composedOf` accept Rails' class-name String and derive the
`name.camelize` default, resolving it through activesupport's `constantize`
registry inside the generated reader/writer
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/aggregations.rb:227`, `:249-253`,
`:262`).

`packages/activerecord/test/models/customer.ts` still passes
the value-object CLASS to every declaration and spells out a `mapping` even
where Rails infers it. Rails
(`vendor/rails/v8.1.4.1/activerecord/test/models/customer.rb:6-14`):

```ruby
composed_of :address, mapping: [ %w(address_street street), ... ], allow_nil: true
composed_of :balance, class_name: "Money", mapping: %i(balance amount)
composed_of :gps_location, allow_nil: true
composed_of :fullname_no_converter, mapping: %w(name to_s), class_name: "Fullname"
```

Note `:gps_location` carries no mapping at all — Rails infers
`[ :gps_location, :gps_location ]`, which lands on the snake_case column. The
trails partId is `gpsLocation`, so the inferred pair does not name the
`gps_location` column; converging that arm needs the attribute-name side
settled, not just the declaration rewritten.

## Converged shape

`registerConstant` the value classes (`Address`, `Money`, `GpsLocation`,
`Fullname`) alongside their definitions in `customer.ts`, then declare each
aggregation with Rails' `class_name: "Money"` String spelling and drop the
mappings Rails infers.

## Acceptance criteria

- [ ] Every `composedOf` call in `customer.ts` uses a class-name String.
- [ ] `gpsLocation` declares no `mapping`, or the story is closed with the
      attribute-naming blocker written down.
- [ ] `aggregations.test.ts`, `aggregations.trails.test.ts` and
      `reflection.test.ts` stay green.

## Audit 2026-10-22

**Partly landed** (2026-10-22): every `composedOf` in
`test-helpers/models/customer.ts:104-150` already passes a class-name String, so the first
criterion is met. The `converter: "parse"` and `constructor` spellings belong to
`composed-of-converter-symbol-arm` and `composed-of-constructor-option-key`. What remains here
is the mappings Rails infers: `gpsLocation` / `nonBlankGpsLocation` still declare
`[["gps_location", "gpsLocation"]]` (`:127-135`), where `customer.rb` declares none.

## Re-checked 2026-12-27

Against trails `dfe898c189`. Where this note and the text above disagree, this note is current.

Only `gpsLocation` is left (`packages/activerecord/test/models/customer.ts:128-132`). `nonBlankGpsLocation` is right: `customer.rb` gives `non_blank_gps_location` an explicit mapping. The inferred mapping is built as `[name, name]` at `packages/activerecord/lib/aggregations.ts:38` and `packages/activerecord/lib/reflection.ts:498`. It still waits on the operator's decision about how a composed_of part name maps to its column.
