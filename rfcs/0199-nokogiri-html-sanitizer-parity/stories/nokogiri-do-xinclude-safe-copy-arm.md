---
title: "Port do_xinclude's safe_copy arm onto XML::Node"
status: in-progress
updated: 2026-12-23
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps:
  [
    "nokogiri-libxml2-wasm-export-missing-c-functions",
    "nokogiri-libxml2-wasm-export-free-and-hash-scan",
    "nokogiri-libxml2-wasm-xinclude-flags-and-read-io",
  ]
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11759
claim: "2026-12-23T13:25:40Z"
assignee: "nokogiri-html4-document"
blocked-by: null
closed-reason: null
---

## Context

nokogiri v1.19.7 gave `XML::Node#do_xinclude` a `safe_copy:` keyword
(`vendor/nokogiri/v1.19.7/lib/nokogiri/xml/node.rb:576-588`): with
`safe_copy: true` (the default) on libxml2 it walks
`xpath(XINCLUDE_QUERY, XINCLUDE_NAMESPACES)` and calls
`safe_process_xinclude` on each include node, so wrapped nodes survive;
otherwise it calls `process_xincludes`. `Document.parse` passes
`safe_copy: false` (`xml/document.rb:88-90`).

trails' `doXinclude` lives on `XmlDocument`
(`packages/nokogiri/lib/xml/document.ts`), not `XmlNode`, takes the
`safeCopy` keyword since the 1.19.7 burn-down, and always takes the
`process_xincludes` arm.

Hazard found in review of trails#11702: `processXincludes` now passes its
flags to `xmlXIncludeProcessTreeFlags`, so `doXinclude(NOXINCNODE)` frees
the `<xi:include>` node while an existing wrapper still points at it, and
that wrapper answers from freed memory. The default `safe_copy: true` arm
prevents this in Ruby. `xmlReplaceNode`, which
`noko_xml_node__safe_process_xinclude`
(`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_node.c:2265`) needs, is exported
by trails#11702.

## Acceptance criteria

- [ ] `doXinclude` moves to `XmlNode` at its Rails file, with the
      `safe_copy` arm ported (`XINCLUDE_QUERY`, `XINCLUDE_NAMESPACES`,
      `safe_process_xinclude`).
- [ ] The `@missingRailsCall` receipt on `doXinclude` is removed.
- [ ] The `test/xml/test_xinclude.rb` v1.19.7 tests that turn on
      `safe_copy` are ported.
- [ ] A wrapper of an `<xi:include>` node taken before
      `doXinclude(NOXINCNODE)` is still valid after it, with a test.
