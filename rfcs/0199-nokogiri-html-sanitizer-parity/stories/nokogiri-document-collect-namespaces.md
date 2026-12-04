---
title: "nokogiri-document-collect-namespaces"
status: draft
updated: 2026-12-04
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`XML::Document#collect_namespaces` (`vendor/nokogiri/v1.19.7/lib/nokogiri/xml/document.rb`, `xpath("//namespace::*")` folded into a `"xmlns[:prefix]" => href` hash) is not ported in trails, on `XmlDocument` or on `HTML5::Document` (`packages/nokogiri/lib/html5/document.ts`). After `nokogiri-html5-foreign-namespace-declared-on-root`, a parsed HTML5 document with `<svg>` / `<math>` declares those namespaces on the root (`nsDef` on the parse5 root, read by `HTML5::Node#namespaceDefinitions`). On ruby 3.3.11 / nokogiri 1.19.7, `Nokogiri::HTML5("<svg><circle/></svg><math/>").collect_namespaces` is `{"xmlns:math"=>"http://www.w3.org/1998/Math/MathML", "xmlns:svg"=>"http://www.w3.org/2000/svg"}`.

## Acceptance criteria

- [ ] `Document#collectNamespaces` is ported at its nokogiri name and answers as MRI does for an XML document and for that HTML5 document.
- [ ] `packages/nokogiri/test/html5/foreign-namespace.trails.test.ts` asserts the HTML5 answer.
