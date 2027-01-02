---
title: "parity:test drops Minitest::Spec examples named with a Symbol (it :test_x)"
status: in-progress
updated: 2027-01-02
rfc: "0492-parity-checks-give-right-answers"
cluster: test-comparison
packages: ["parity", "nokogiri"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12231
claim: "2027-01-02T17:51:49Z"
assignee: "alias-ports-the-extractor-cannot-read-match-on-declare-alone"
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/test-compare/extract-ruby-tests.rb` reads a test's name through `extract_first_string` / `traverse_for_string` (`:3102`), which only answers for string nodes. A Minitest::Spec example named with a Symbol, `it :test_exception do`, parses as `[:symbol_literal, [:symbol, [:@ident, "test_exception"]]]`, so `process_it` (`:865`) gets no name and drops the test. Minitest itself accepts any object there: `it` builds the method name from `desc`.

nokogiri v1.19.7 names 26 tests this way, and `parity:test` lists neither file, ported or not:

- `vendor/nokogiri/v1.19.7/test/xml/sax/test_push_parser.rb` (21 tests)
- `vendor/nokogiri/v1.19.7/test/html4/sax/test_push_parser.rb` (5 tests)

`test/test_encoding_handler.rb` has 6 more, out of scope as `NOT_CALLED`. trails#11806 ported 7 tests of the first file, and their names had to be checked by hand.

## Acceptance criteria

- `it :name do` and `it(:name) do` are extracted, for `specify` too, with a fixture test of the extractor that fails without the fix.
- The name convention for a `test_`-prefixed Symbol is settled (the ported files write `exception` for `:test_exception`, as `def test_exception` is read), and both ported nokogiri files match by it.
- Both nokogiri files appear in `pnpm parity:test --package nokogiri`, with no other package's matched count dropping.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`pnpm parity:test --package nokogiri` reports 811/943 and has no row for either `test_push_parser.rb`.
