---
title: "nokogiri: HTML5::Document answers collect_namespaces"
status: in-progress
updated: 2026-12-05
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11168
claim: "2026-12-05T21:24:20Z"
assignee: "nokogiri-document-collect-namespaces"
blocked-by: null
closed-reason: null
---

## Context

`XML::Document#collect_namespaces` (`vendor/nokogiri/v1.19.7/lib/nokogiri/xml/document.rb`, `xpath("//namespace::*")` folded into a `"xmlns[:prefix]" => href` hash) is ported on `XmlDocument` (`packages/nokogiri/lib/xml/document.ts`, `collectNamespaces`), and `test_collect_namespaces` runs in `packages/nokogiri/test/xml/test-document.test.ts`. `HTML5::Document` (`packages/nokogiri/lib/html5/document.ts`) extends `HTML5::Node`, not `XmlDocument`, so it has no `collectNamespaces`, while in Ruby every HTML5 document inherits it. After `nokogiri-html5-foreign-namespace-declared-on-root`, a parsed HTML5 document with `<svg>` / `<math>` declares those namespaces on the root. On ruby 3.3.11 / nokogiri 1.19.7, `Nokogiri::HTML5("<svg><circle/></svg><math/>").collect_namespaces` is `{"xmlns:math"=>"http://www.w3.org/1998/Math/MathML", "xmlns:svg"=>"http://www.w3.org/2000/svg"}`.

The `NOT_CALLED` per-test row for `xml/test_document.rb` in `packages/parity/lib/unported-files/nokogiri.ts` still lists `"collect namespaces"`, though the test is now ported.

## Acceptance criteria

- [ ] `HTML5::Document#collectNamespaces` answers the hash above, reached through the same body as `XML::Document#collect_namespaces` (inherited once `nokogiri-html4-document` gives HTML5 its Ruby chain; until then, a shared call, not a copy).
- [ ] `packages/nokogiri/test/html5/foreign-namespace.trails.test.ts` asserts the HTML5 answer.
- [ ] `"collect namespaces"` is removed from the `NOT_CALLED` row in `unported-files/nokogiri.ts`.
