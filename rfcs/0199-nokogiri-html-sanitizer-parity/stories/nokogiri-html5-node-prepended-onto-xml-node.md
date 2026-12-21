---
title: "nokogiri: prepend HTML5::Node onto XML::Node instead of per-class delegates"
status: blocked
updated: 2026-12-06
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps:
  - nokogiri-html5-node-split-parse5-backend
  - html5-document-extends-xml-document-chain
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: "2026-12-06T15:24:18Z"
assignee: "nokogiri-html5-node-prepended-onto-xml-node"
blocked-by: "needs nokogiri-html5-node-split-parse5-backend: HTML5::Node is the parse5 backend class, not node.rb's module"
closed-reason: null
---

## Context

nokogiri mixes `HTML5::Node` into every XML node with `Nokogiri::XML::Node.prepend(Nokogiri::HTML5::Node)` (`vendor/nokogiri/v1.19.7/lib/nokogiri/html5/node.rb`, end of file). So `HTML5::DocumentFragment` (an `XML::DocumentFragment`) answers `write_to` / `inner_html` / `fragment` from `HTML5::Node`, which checks `document.is_a?(HTML5::Document)`. In trails, `HTML5::Node` is a separate subclass (`packages/nokogiri/lib/html5/node.ts`), and `HTML5::DocumentFragment` (`packages/nokogiri/lib/html5/document-fragment.ts`) delegates by hand: `content` through `Reflect.get(Node.prototype, ...)`, and `writeTo` / `htmlStandardSerialize` through `Node.prototype.writeTo.call` (trails#11090). Those delegates have no Ruby counterpart.

## Acceptance criteria

- [ ] `HTML5::Node` is prepended onto `XML::Node` with ruby-compat's `prepend()` (CLAUDE.md § "Module mixins"), so its `document.is_a?(HTML5::Document)` guards pick the arm, as Ruby does.
- [ ] `HTML5::DocumentFragment`'s hand-written `content`, `writeTo` and `htmlStandardSerialize` delegates are deleted.
