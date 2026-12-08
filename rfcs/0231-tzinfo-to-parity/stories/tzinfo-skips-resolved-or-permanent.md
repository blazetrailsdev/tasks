---
title: "tzinfo's 19 skipped tests pass or are PERMANENT-SKIP with a reason"
status: blocked
updated: 2026-12-08
rfc: "0231-tzinfo-to-parity"
cluster: null
packages: ["tzinfo"]
deps:
  - tzinfo-timezone-get-over-data-source
  - tzinfo-timezone-reads-the-data-source
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11256
claim: "2026-12-08T11:48:58Z"
assignee: "tzinfo-skips-resolved-or-permanent"
blocked-by: "waits on tzinfo-timezone-get-over-data-source (canonical linked) and tzinfo-timezone-reads-the-data-source (encoded-identifier proxy groups)"
closed-reason: null
---

## Context

RFC 0231's Verification step allows only `PERMANENT-SKIP` skips. `pnpm parity:test --package tzinfo` (trails `da5898cad2`, 2026-12-05) reports 19 matched-but-skipped tests (7 more are already permanent):

- `data_sources/tc_ruby_data_source.rb` (5)
- `tc_country.rb` (4)
- `data_sources/tc_country_info.rb` (3)
- `data_sources/tc_linked_timezone_info.rb` (3)
- `tc_timezone_proxy.rb` (2)
- `data_sources/tc_data_timezone_info.rb` (1)
- `data_sources/tc_timezone_info.rb` (1)

Most are likely Ruby-only taint/frozen/encoding assertions (`*_tainted*`, `*_frozen*`, `*returned_strings_frozen`), which other packages mark `PERMANENT-SKIP` with a reason.

## Acceptance criteria

- [ ] Each of the 19 skips either becomes a passing test or is marked `PERMANENT-SKIP` with a reason naming the Ruby-only behavior (taint, String encoding tags, …).
- [ ] No remaining skip in these seven files lacks a `PERMANENT-SKIP` reason.
