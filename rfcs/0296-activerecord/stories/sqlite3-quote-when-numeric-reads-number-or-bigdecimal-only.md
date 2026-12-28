---
title: "activerecord: sqlite3 quote's when Numeric admits only a number or a BigDecimal"
status: draft
updated: 2026-12-07
rfc: "0296-activerecord"
cluster: null
packages: ["activerecord", "ruby-compat"]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Left by trails#8759. `SQLite3::Quoting#quote`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/sqlite3/quoting.rb:53-64`)
is `case value when Numeric` then `if value.finite?`. The port
(`packages/activerecord/lib/connection-adapters/sqlite3/quoting.ts`, `quote`) spells `when Numeric`
as `typeof value === "number" || value instanceof BigDecimal`, so a `bigint` or a ruby-compat
`Rational` takes the `else` arm and never reaches `isFinite`. ruby-compat's `isFinite`
(`packages/ruby-compat/lib/numeric.ts`) already answers for a `bigint`; that arm has no caller.

ruby-compat's `Numeric === x` is `rbObjIsKindOf(x, rbCNumeric)`. It is true for a number, a
bigint and a `BigDecimal`, and `Rational` and `Complex` extend `rbCNumeric`. `quote` does not
use it yet (`packages/activerecord/lib/connection-adapters/sqlite3/quoting.ts:30`).
Checked against trails `296bd62ad9` on 2026-12-28.

## Acceptance criteria

- [ ] `quote`'s `when Numeric` is `rbObjIsKindOf(value, rbCNumeric)`.
- [ ] `isFinite` (`packages/ruby-compat/lib/numeric.ts:236`) answers `Numeric#finite?` (`vendor/ruby/v3.3.11/numeric.rb:38`) for a `Rational`, where it raises `NoMethodError` today.
- [ ] `adapters/sqlite3/quoting.test.ts` stays green.
