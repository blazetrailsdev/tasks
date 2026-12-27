---
title: "nokogiri-html5lib-tree-construction-tests"
status: in-progress
updated: 2026-12-27
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps:
  - nokogiri-gumbo-builds-libxml-tree
deps-rfc: []
est-loc: null
priority: null
pr: trails#11935
claim: "2026-12-27T13:00:27Z"
assignee: "nokogiri-entity-reference-new-on-html5-document"
blocked-by: null
closed-reason: null
---

## Context

`vendor/nokogiri/v1.19.7/test/html5/test_tree_construction.rb` generates its tests from `test/html5lib-tests/tree-construction/*.dat`. That directory is a git submodule upstream, and the vendored tree leaves it empty (`vendor/nokogiri/v1.19.7/test/html5lib-tests/`), so neither its tree assertions nor its error-count assertions are ported. `nokogiri-gumbo-table-mode-and-reprocess-error-sites` recorded gumbo's table-mode, reprocessed-token and lexer-position errors in `packages/nokogiri/lib/gumbo.ts`, checked against ruby 3.3.11 / nokogiri 1.19.4 by a random corpus only.

## Acceptance criteria

- [ ] The html5lib-tests revision that nokogiri v1.19.7 pins is vendored, at least `tree-construction/*.dat`, by the vendor manifest (`vendor/README.md`).
- [ ] `test_tree_construction.rb` is ported to `packages/nokogiri/test/html5/test-tree-construction.test.ts`, with its tree and error-count assertions and Ruby's test names.
- [ ] A `.dat` case that differs is converged, or filed with its input and Ruby's output.
