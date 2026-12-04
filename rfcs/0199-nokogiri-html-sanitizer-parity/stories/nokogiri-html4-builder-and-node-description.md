---
title: "nokogiri-html4-builder-and-node-description"
status: closed
updated: 2026-12-04
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps:
  - nokogiri-html4-document-and-fragment
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "FALSIFIED: duplicates the remainders kept open on nokogiri-html4-html5-builder and nokogiri-node-canonicalize-and-description"
---

## Context

Split from `nokogiri-html4-html5-builder` and `nokogiri-node-canonicalize-and-description`, whose HTML5 / canonicalize halves shipped. Both remaining pieces need `HTML4::Document` and friends (`nokogiri-html4-document-and-fragment`):

- `Nokogiri::HTML4::Builder` (`vendor/nokogiri/v1.19.7/lib/nokogiri/html4/builder.rb`) subclasses `XML::Builder` and reaches `HTML4::Document` through `ClassResolver#related_class("Document")` (`xml/builder.rb:312`). `packages/nokogiri/lib/html5/builder.ts` is the sibling. Its unported-files row is in `packages/parity/lib/unported-files/nokogiri.ts`.
- `XML::Node#description` (`vendor/nokogiri/v1.19.7/lib/nokogiri/xml/node.rb:1304-1308`) reads `HTML4::ElementDescription[name]`.

`test_class_resolver.rb:26-41`'s `Nokogiri::XML::Builder` example is parked in `packages/nokogiri/test/test-class-resolver.test.ts`.

## Acceptance criteria

- [ ] `html4/builder.ts` mirrors `html4/builder.rb`, seated on `HTML4`; its unported-files row is deleted.
- [ ] `XmlNode#description` is ported over `HTML4::ElementDescription`.
- [ ] The `Nokogiri::XML::Builder` "finds the right things" test runs un-skipped with Rails' three assertions.
