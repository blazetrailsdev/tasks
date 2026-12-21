---
title: "nokogiri-html4-html5-builder"
status: blocked
updated: 2026-12-04
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: ["nokogiri-html4-document-and-fragment"]
deps-rfc: []
est-loc: 120
priority: 8
pr: trails#11090
claim: "2026-12-04T13:16:28Z"
assignee: "nokogiri-html5-serialize-encoding"
blocked-by: "HTML4::Builder waits on nokogiri-html4-document-and-fragment; HTML5::Builder shipped in trails#11090"
closed-reason: null
---

## Context

`Nokogiri::HTML4::Builder` (`vendor/nokogiri/v1.19.7/lib/nokogiri/html4/builder.rb`) and `Nokogiri::HTML5::Builder` (`vendor/nokogiri/v1.19.7/lib/nokogiri/html5/builder.rb`) are unported: `packages/nokogiri/lib/` has only `xml/builder.ts`. Both subclass `XML::Builder` and reach their document class through `ClassResolver#related_class("Document")` (`xml/builder.rb:312`, ported in trails#11005). `test_class_resolver.rb:26-41`'s `Nokogiri::XML::Builder` example asserts on both and is parked in `packages/nokogiri/test/test-class-resolver.test.ts` behind this story. `HTML4::Builder` needs `HTML4::Document` (`nokogiri-html4-document-and-fragment`).

## Acceptance criteria

- `html4/builder.ts` and `html5/builder.ts` mirror the two Ruby files, each seated on its namespace.
- The `Nokogiri::XML::Builder` "finds the right things" test in `test-class-resolver.test.ts` runs un-skipped with Rails' three assertions.
