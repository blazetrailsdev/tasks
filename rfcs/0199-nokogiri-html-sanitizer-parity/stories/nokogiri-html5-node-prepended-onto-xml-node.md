---
title: "nokogiri: prepend HTML5::Node onto XML::Node instead of per-class delegates"
status: ready
updated: 2026-12-05
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps:
  - nokogiri-html5-node-split-parse5-backend
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

nokogiri mixes `HTML5::Node` into every XML node with `Nokogiri::XML::Node.prepend(Nokogiri::HTML5::Node)` (`vendor/nokogiri/v1.19.7/lib/nokogiri/html5/node.rb`, end of file). So `HTML5::DocumentFragment` (an `XML::DocumentFragment`) answers `write_to` / `inner_html` / `fragment` from `HTML5::Node`, which checks `document.is_a?(HTML5::Document)`. In trails, `HTML5::Node` is a separate subclass (`packages/nokogiri/lib/html5/node.ts`), and `HTML5::DocumentFragment` (`packages/nokogiri/lib/html5/document-fragment.ts`) delegates by hand: `content` through `Reflect.get(Node.prototype, ...)`, and `writeTo` / `htmlStandardSerialize` through `Node.prototype.writeTo.call` (trails#11090). Those delegates have no Ruby counterpart.

## Acceptance criteria

- [ ] `HTML5::Node` is prepended onto `XML::Node` with ruby-compat's `prepend()` (CLAUDE.md § "Module mixins"), so its `document.is_a?(HTML5::Document)` guards pick the arm, as Ruby does.
- [ ] `HTML5::DocumentFragment`'s hand-written `content`, `writeTo` and `htmlStandardSerialize` delegates are deleted.
