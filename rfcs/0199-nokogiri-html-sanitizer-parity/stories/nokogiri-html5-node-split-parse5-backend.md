---
title: "nokogiri-html5-node-split-parse5-backend"
status: claimed
updated: 2026-12-08
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-08T18:44:52Z"
assignee: "nokogiri-gumbo-tree-construction-error-coverage"
blocked-by: null
closed-reason: null
---

## Context

`nokogiri-html5-node-prepended-onto-xml-node` asks for `Nokogiri::XML::Node.prepend(Nokogiri::HTML5::Node)` (`vendor/nokogiri/v1.19.7/lib/nokogiri/html5/node.rb:99`). In trails `HTML5::Node` (`packages/nokogiri/lib/html5/node.ts`, ~690 lines) is not that four-method module (`inner_html`, `write_to`, `fragment`, `add_child_node_and_reparent_attrs`, `node.rb:31-97`): it is the parse5-backed node class, holding the gumbo tree primitives (`content`, `children`, `htmlStandardSerialize`, sibling insertion) that Ruby keeps in C on `XML::Node`. `HTML5::DocumentFragment` (`lib/html5/document-fragment.ts`) is an `XML::DocumentFragment` over a parse5 `_node`, so its `content` / `writeTo` / `htmlStandardSerialize` delegates reach those parse5 primitives, not the module. Prepending the module onto `XmlNode` cannot remove the delegates until the parse5 backend is split from the module.

## Acceptance criteria

- [ ] The parse5 tree primitives move off `HTML5::Node` onto the node backend (where `XML::Node`'s libxml primitives live), so `HTML5::Node` holds only `node.rb`'s methods.
- [ ] `XML::DocumentFragment` answers `content` / `htmlStandardSerialize` over a parse5 `_node` without a per-class delegate.
