---
title: "tzinfo test titles match the extracted Ruby names (encoded suffixes, subsequent rules N args)"
status: in-progress
updated: 2026-12-07
rfc: "0231-tzinfo-to-parity"
cluster: null
packages: ["tzinfo"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11224
claim: "2026-12-07T13:24:21Z"
assignee: "tzinfo-offset-and-period-accessor-tests"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package tzinfo` (trails `da5898cad2`, 2026-12-05) counts 30 tests as missing in files whose stories are done. The TS test is present, but its title doesn't match the Ruby name that test-compare collapses to:

- Encoding-suffixed names: Ruby's extractor yields `… with utf 8 encoded code` / `iso 8859 1` / `utf 16`. The TS tests write `utf_8` / `iso_8859_1` / `utf_16`, which leaves 24 tests missing with 24 TS-only extras:
  - `tc_country.rb`: `get valid|not exist|invalid|case with … encoded code` (12)
  - `tc_timezone_proxy.rb`: `valid|not exist with … encoded identifier` (6)
  - `data_sources/tc_ruby_data_source.rb`: `load timezone info in index but file does not exist|module names do not match zone with utf 8|utf 16 encoded identifier` (4)
- `format2/tc_timezone_definer.rb`: Ruby expands `subsequent rules 0..5 args` (6). The TS side has a single test titled `subsequent rules <expr> args`, built from a loop variable.
- `tc_country.rb` also has two TS-only tests, `=~ operator matches against code` and `=~ operator returns nil when regexp does not match`, with no Ruby counterpart.

## Acceptance criteria

- [ ] The 24 encoded-name tests use the titles the Ruby extractor produces (literal `it("…")` names), and the TS-only extras disappear.
- [ ] `subsequent rules N args` is six literal tests, one per arity, as `tc_timezone_definer.rb` expands them.
- [ ] The two `=~` tests are removed, or moved to `*.trails.test.ts` if they cover trails-only behavior.
- [ ] `tc_country.rb`, `tc_timezone_proxy.rb`, `tc_ruby_data_source.rb` and `format2/tc_timezone_definer.rb` show 0 Miss and 0 Extra.
