---
title: "Port the accessor and equality tests of TimezoneOffset and the TimezonePeriod family"
status: in-progress
updated: 2026-12-07
rfc: "0231-tzinfo-to-parity"
cluster: null
packages: ["tzinfo"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11224
claim: "2026-12-07T13:24:21Z"
assignee: "tzinfo-offset-and-period-accessor-tests"
blocked-by: null
closed-reason: null
---

## Context

`tzinfo-offset-transition-and-periods` (trails#10003) ported these members (`timezone_offset.rb` and `transitions_timezone_period.rb` are 100% in `parity:api`) but not all of their tests. `pnpm parity:test --package tzinfo` (trails `da5898cad2`, 2026-12-05) lists 20 missing:

- `tc_timezone_offset.rb` (10): `base utc offset`, `utc offset`, `observed utc offset`, `utc total offset`, `abbreviation`, `abbr`, `abbreviation frozen`, `abbr frozen`, `equality`, `eql`
- `tc_timezone_period.rb` (6): `base utc offset`, `utc offset`, `abbreviation`, `abbr`, `observed utc offset`, `utc total offset`. The four `local starts/ends at bounded/unbounded` tests stay with `tzinfo-period-and-transition-local-timestamps`.
- `tc_offset_timezone_period.rb` (2) and `tc_transitions_timezone_period.rb` (2): `equality`, `eql`

None of these build a `TimestampWithOffset`, so this story does not wait on `tzinfo-with-offset-classes`.

## Acceptance criteria

- [ ] The 20 tests are ported by name, one inline `expect` per Ruby assertion.
- [ ] Where a Ruby alias (`abbr` / `abbreviation`, `utc_offset` / `base_utc_offset`) has no TS member, the alias is ported in the lib file with the test.
- [ ] `tc_timezone_offset.rb`, `tc_offset_timezone_period.rb` and `tc_transitions_timezone_period.rb` show 0 Miss. `tc_timezone_period.rb` shows only the four local-timestamp tests as missing.
