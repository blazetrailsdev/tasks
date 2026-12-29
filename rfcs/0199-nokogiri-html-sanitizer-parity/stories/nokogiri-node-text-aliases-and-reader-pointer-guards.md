---
title: "Node#text aliases Node's own content; blank? and attribute_nodes check the pointer"
status: in-progress
updated: 2026-12-29
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12016
claim: "2026-12-29T12:45:30Z"
assignee: "nokogiri-node-text-aliases-and-reader-pointer-guards"
blocked-by: null
closed-reason: null
---

## Context

Found while porting `test_attr.rb` (trails#12009). `Node` readers in
`packages/nokogiri/lib/xml/node.ts` differ from
`vendor/nokogiri/v1.19.7/` in two ways. Each result below was run on
trails and on Ruby nokogiri.

**Aliases of `content` dispatch to an override.** `text` and `inner_text` are
`alias_method`s of `Node#content` (`lib/nokogiri/xml/node.rb:601-602`), so a
subclass that overrides `content` does not change them. `innerText()`
(`node.ts:340`) and `text()` (`node.ts:702`) call `this.content`. For the
declaration of `<!ENTITY e "E&#38;x">`, Ruby's `content` / `text` /
`inner_text` are `"E&x"` / `""` / `""`; trails gives `"E&x"` for all three.

**Two readers skip the null-pointer check.** `isBlank()` (`node.ts:665`) and
`attributeNodes` (`node.ts:834`) test `this._node instanceof ...` and never
reach `pointerId`. `rb_xml_node_blank_eh` (`ext/nokogiri/xml_node.c:663-668`)
and `rb_xml_node_attribute_nodes` (`:583-590`) start with
`Noko_Node_Get_Struct`, so an allocated `Element` raises `RuntimeError`
"Uninitialized Nokogiri::XML::Element struct (null data pointer)". trails
returns `false` and `[]`. `isBlank` also open-codes the whitespace test in
place of `xmlIsBlankNode`, which `@blazetrails/libxml2-wasm` already exports.

Overlaps `nokogiri-node-content-returns-nil` at `innerText`, `text` and
`isBlank`; do them in either order, not in parallel.

## Acceptance criteria

- [ ] `text()` and `innerText()` read `Node`'s own `content`, whatever a
      subclass overrides. A test covers `EntityDecl` and fails on the old code.
- [ ] `isBlank()` is `xmlIsBlankNode(this.pointerId) === 1`.
- [ ] `attributeNodes` starts from `pointerId`, as `noko_xml_node_attrs` does.
- [ ] Both raise `RuntimeError` on an uninitialized node, with tests.
