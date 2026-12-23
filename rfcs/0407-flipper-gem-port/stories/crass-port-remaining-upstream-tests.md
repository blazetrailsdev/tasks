---
title: "html-sanitizer: port the rest of crass 1.0.10's test files"
status: done
updated: 2026-12-23
rfc: "0407-flipper-gem-port"
cluster: flipper-sanitize
packages: ["html-sanitizer"]
deps: []
deps-rfc: []
est-loc: 700
priority: null
pr: trails#11762
claim: "2026-12-23T14:28:29Z"
assignee: "crass-port-remaining-upstream-tests"
blocked-by: null
closed-reason: null
---

## Context

`crass-security-bump` moved the crass port to v1.0.10 and ran the five files
below against it. The LOC ceiling left these out of that PR, listed
as `NOT_YET_PORTED` in `packages/html-sanitizer/parity.config.ts`:

- `vendor/crass/v1.0.10/test/test_parser_depth.rb:12-202`
- `vendor/crass/v1.0.10/test/test_tokenizer_bad_url.rb:13-154`
- `vendor/crass/v1.0.10/test/test_tokenizer_comments.rb:8-43`
- `vendor/crass/v1.0.10/test/test_tokenizer_unicode.rb:16-144`
- `vendor/crass/v1.0.10/test/test_crass.rb:4-31` (`Crass.parse` now exists in
  `packages/html-sanitizer/lib/crass.ts`)

- `vendor/crass/v1.0.10/test/shared/parse_rules.rb:407-438`: the five exponent
  cases, and the other shared rule tests with them. `test_parse_rules.rb` and
  `test_parse_stylesheet.rb` run them through `behaves_like`, which
  `parity:test` does not expand, so it does not report them missing.

Two more gaps in files that are ported:

- `test_serialization.rb:10-21` loops over the six stylesheets in
  `test/support/serialization/` (12,284 lines). They are not copied into trails.
  The port round-trips all six as crass does.
- `test_serialization.rb:135` is ported under its Ruby title, but `parity:test`
  counts it as missing: the Ruby extractor keeps the `\\` of a double-quoted
  title as two characters where Ruby reads one
  (`packages/parity/lib/test-compare/extract-ruby-tests.rb`).

`packages/html-sanitizer/test/crass/tokenizer.trails.test.ts` holds one short
case each for the depth limit, the bad URL, the comment run and the exponent
clamp until then.

## Acceptance criteria

- [ ] The five files are ported at their Rails names and their
      `unportedFiles` rows are deleted, with the four stand-in cases removed
      from `tokenizer.trails.test.ts`.
- [ ] The shared rule tests run under both `#parse_rules` and
      `#parse_stylesheet`.
- [ ] The stylesheet loop of `test_serialization.rb` runs over the six files.
- [ ] The extractor unescapes `\\` in a double-quoted title, so
      `parity:test --package crass` reports no missing test.
