---
title: "XmlMini PARSING date uses Date.strptime as Rails 8.1 does"
status: draft
updated: 2026-12-13
rfc: "0299-activesupport"
cluster: null
packages: []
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

Found while bumping the date gem (trails#11400). `ActiveSupport::XmlMini::PARSING["date"]` calls the wrong `Date` method.

- Rails 8.1.4.1: `vendor/rails/v8.1.4.1/activesupport/lib/active_support/xml_mini.rb:68` is
  `Proc.new { |date| ::Date.strptime(date.to_s.strip, "%Y-%m-%d") }`.
- trails: `PARSING.date` in `packages/activesupport/lib/xml-mini.ts` is `RubyDate.parse(date as string)`: no `to_s`, no `strip`, and the lenient parser. A value such as `"Nov 12 2013"` parses here, where Rails raises.
- The test follows the wrong body. Rails' `test_date` (`vendor/rails/v8.1.4.1/activesupport/test/xml_mini_test.rb:261-266`) asserts `ArgumentError` for both `1384190018` and `"not really a date"`. `packages/activesupport/test/xml-mini.test.ts` ("date") asserts `TypeError` for the first and a bare `toThrow()` for the second.

`PARSING` is a constant, so it has no body pin and no bump-ledger row: the Rails 8.1 burn-down stories will not surface this. Under Ruby 3.3.11, `Date.strptime` with that format answers 2013-11-12 for `"2013-11-12T0211Z"` and raises `Date::Error` (an `ArgumentError`) for the other two.

## Acceptance criteria

- [ ] `PARSING.date` is `Date.strptime(toS(date).strip, "%Y-%m-%d")`, as xml_mini.rb:68.
- [ ] The "date" test asserts what `test_date` asserts, `ArgumentError` in both raising cases.
- [ ] The other `PARSING` entries are compared with xml_mini.rb:66-99 for the same 8.1 drift.
