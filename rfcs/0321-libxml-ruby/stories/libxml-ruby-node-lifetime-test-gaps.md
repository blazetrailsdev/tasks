---
title: "libxml-ruby-node-lifetime-test-gaps"
status: draft
updated: 2026-12-20
rfc: "0321-libxml-ruby"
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

PR trails#11631 added GC lifetime handling for docless node trees in packages/libxml-ruby/lib/node.ts, attr.ts and attributes.ts. It mirrors `rxml_node_mark` / `rxml_attr_mark` / `rxml_attributes_mark` (vendor/libxml-ruby/6.0.0/ext/libxml/ruby_xml_node.c:132-147, ruby_xml_attr.c:40-47, ruby_xml_attributes.c:35-37). Its regressions in packages/libxml-ruby/test/libxml-ruby.trails.test.ts have gaps the review found:

- Reverting `prev._owner = this._owner` (`Attr#prev`, ruby_xml_attr.c:192) fails no test.
- The "an attribute attributes keeps a docless node alive" case depends on test order and heap reuse: it fails only under `-t`.
- The wrapper-identity assertions (two reads of `p.first` return the same object, which follows a move) were dropped to fit the LOC ceiling.
- Assertions were folded under unrelated names: ancestor namespaces under "register namespaces without a uri raises TypeError", spacePreserve under "base uri resolves xml:base on ancestors", and the `Node.new` content type check under the append test.
- "document honours default save no empty tags" sets the global `XML.defaultSaveNoEmptyTags` (ruby_xml.c:420) with no `try/finally` or `afterEach` reset.

## Acceptance criteria

- [ ] Add a GC regression that fails when the `Attr#prev` owner copy is reverted.
- [ ] Make the `attributes` lifetime case fail deterministically in a full-file run when `attributes._owner = this` is reverted (for example, isolate the heap-reuse allocation per case).
- [ ] Restore the wrapper-identity-after-move assertions.
- [ ] Split each folded assertion back into its own named test.
- [ ] Reset `defaultSaveNoEmptyTags` in `afterEach`, or restore the `try/finally`.
