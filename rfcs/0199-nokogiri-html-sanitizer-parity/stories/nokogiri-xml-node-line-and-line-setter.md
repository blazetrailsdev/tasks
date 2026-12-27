---
title: "nokogiri-xml-node-line-and-line-setter"
status: in-progress
updated: 2026-12-27
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11945
claim: "2026-12-27T17:19:25Z"
assignee: "nokogiri-empty-attribute-value-has-no-text-child"
blocked-by: null
closed-reason: null
---

## Context

`XML::Node#line` and `#line=` (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_node.c:2080-2115`) are not ported: `packages/nokogiri/lib/xml/node.ts` has neither member. `line` is `xmlGetLineNo(c_node)`, which `packages/libxml2-wasm` does not export. `line=` writes `c_node->line`, and `c_node->psvi` for a text node at 65535 or above. `XmlNodeStruct` in `packages/libxml2-wasm` already reads `line` at offset 56.

These classes undefine both in Nokogiri, and each `rbModUndefMethod` call in trails leaves them out because `Node` has no such member yet: `Document` (`lib/nokogiri/xml/document.rb:434-437`), `DTD` (`dtd.rb:11-12`), `AttributeDecl` (`attribute_decl.rb:13-14`), `ElementDecl` (`element_decl.rb:8-9`), `EntityDecl` (`entity_decl.rb:10-11`). `Attr` undefines only `line=` (`attr.rb:11`).

An HTML5 node's line comes from `gumbo.c`: `set_line` (`vendor/nokogiri/v1.19.7/ext/nokogiri/gumbo.c:106-114`) writes `node->line` for lines below 65535, and `build_tree` calls it on every text, CDATA, comment and element node (`:226-247`). trails#11917 ported `build_tree` as `buildTree` in `packages/nokogiri/lib/gumbo.ts` without it, because parse5 records no position unless `sourceCodeLocationInfo` is on.

## Acceptance criteria

- [ ] `line` answers `xmlGetLineNo`'s result on a libxml node, including a text node past line 65535, and `line=` follows `rb_xml_node_line_set`.
- [ ] The classes above undefine them, and calling either there raises `NoMethodError`.
- [ ] The skipped or missing `line` tests of `test/xml/test_node.rb` run unskipped.
- [ ] `set_line` is ported as `setLine` in `packages/nokogiri/lib/gumbo.ts`, `buildTree` calls it at each site `build_tree` does, and `line` on an HTML5 text, CDATA, comment and element node matches Nokogiri's.
- [ ] The `@missingRailsCall set_line` receipt on `buildTree` is deleted.
