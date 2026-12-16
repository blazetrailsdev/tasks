---
title: "nokogiri-parse5-deep-tree-walks-overflow-stack"
status: done
updated: 2026-12-16
rfc: "0330-nokogiri"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11495
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Rails 8.1's `ActionText::PlainTextConversionTest#test_deeply_nested_tags_are_converted`
(`vendor/rails/v8.1.4.1/actiontext/test/unit/plain_text_conversion_test.rb:123`) nests 10_000
divs. trails' nokogiri recurses per tree level on the parse5 path and overflows the JS stack:
`_cloneNode` (`packages/nokogiri/lib/xml/node/parse5.ts`) and the XPath evaluator's `visit`
(`packages/nokogiri/lib/xml/xpath/evaluator.ts:467-469`, via `xpath-context.ts:48` `namespaceNodes`).
libxml2 and Ruby nokogiri walk these iteratively / in C, so the depth is fine there.

## Acceptance criteria

- [ ] Every tree walk on nokogiri's parse5 path that the actiontext plain-text pipeline reaches
      (dup/clone, XPath descendant visit, serialize) is iterative.
- [ ] `packages/actiontext/test/unit/plain-text-conversion.test.ts` "deeply nested tags are converted"
      runs (not skipped) at 10_000 levels.
