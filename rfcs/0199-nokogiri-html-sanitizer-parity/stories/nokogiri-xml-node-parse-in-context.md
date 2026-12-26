---
title: "nokogiri-xml-node-parse-in-context"
status: in-progress
updated: 2026-12-26
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps:
  - nokogiri-libxml2-wasm-export-missing-c-functions
  - nokogiri-xml-document-fragment-native-new
  - nokogiri-libxml2-wasm-export-free-and-hash-scan
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11876
claim: "2026-12-26T02:15:03Z"
assignee: "nokogiri-gumbo-builds-libxml-tree"
blocked-by: null
closed-reason: null
---

## Context

`DocumentFragment`'s constructor (`packages/nokogiri/lib/xml/document-fragment.ts`) ports `Nokogiri::XML::DocumentFragment#initialize` (`vendor/nokogiri/v1.18.3/lib/nokogiri/xml/document_fragment.rb:85-110`). Its context arm is `context.parse(tags, options)`, i.e. `Node#parse` (`xml/node.rb:1105-1160`) → `in_context` (`xmlParseInNodeContext`). trails ports neither `Node#parse` nor `in_context`, and libxml2-wasm exports no `xmlParseInNodeContext`, so the arm takes the no-context `<root>` wrapper parse and carries `@missingRailsCall parse — CONVERGEABLE nokogiri-xml-node-parse-in-context`.

trails#11702 exported `xmlParseInNodeContext` but left this story out for size.
A working port with tests (`Node#parse`, `inContext`, the fragment's context
arm, `test-node.test.ts`) is on the local branch
`nokogiri-xml-node-parse-in-context-wip` (`c06435019f`, not pushed). It
predates that PR's review fixes: take the `parse` parts from it, not its
`readable.ts`, `extension.ts` or `xpath/`. It also carries the text-node copy
of `nokogiri-reparent-copies-text-nodes`.

## Acceptance criteria

- [ ] `XML::Node#parse` is ported (with `in_context`, via a libxml2-wasm build exporting `xmlParseInNodeContext` or equivalent).
- [ ] `DocumentFragment`'s context arm is `context.parse(tags, options)` and the receipt is deleted.
