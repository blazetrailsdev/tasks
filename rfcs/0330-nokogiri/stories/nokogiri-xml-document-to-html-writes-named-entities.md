---
title: "nokogiri: XML document toHtml writes named entities where nokogiri writes hex character references"
status: draft
updated: 2026-12-26
rfc: "0330-nokogiri"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`XML::Node#toHtml` on a node of an XML document with no encoding writes named HTML entities where nokogiri writes hexadecimal character references. `Document.parse("<r a='x'>é &amp; ©</r>")`, in trails at `eedbb448fa` against nokogiri 1.19.4 (libxml2 2.13.9) on ruby 3.3:

| call              | trails                                 | nokogiri                             |
| ----------------- | -------------------------------------- | ------------------------------------ |
| `d.root.toHtml()` | `<r a="x">&eacute; &amp; &copy;</r>`   | `<r a="x">&#xE9; &amp; &#xA9;</r>`   |
| `d.toHtml()`      | `<r a="x">&eacute; &amp; &copy;</r>\n` | `<r a="x">&#xE9; &amp; &#xA9;</r>\n` |

Attributes are fixed by trails#12024 (`packages/libxml2-wasm/wasm/patches/0001-Serialize-HTML-attributes-as-libxml2-2.13.patch`), so `attr.toHtml()` after `attr.value = "é"` writes `&#xE9;` as nokogiri does. Only text is left.

`toXml()` and `toHtml({ encoding: "UTF-8" })` already match. So does an HTML4 document with no encoding: nokogiri itself writes `&eacute;` there, and that must not change.

The Ruby is `Node#to_html` (`vendor/nokogiri/v1.19.7/lib/nokogiri/xml/node.rb:1444-1446`) into `native_write_to` (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_node.c:1737-1770`). `nativeWriteTo` in `packages/nokogiri/lib/xml/node.ts` makes the same libxml2 calls, so the difference is inside libxml2:

- 2.13.9, which nokogiri bundles (`vendor/nokogiri/v1.19.7/dependencies.yml:3`), escapes HTML text with `xmlEncodeEntitiesReentrant(doc, content)` (`HTMLtree.c:848`), which picks its form from `doc->type == XML_HTML_DOCUMENT_NODE` and `doc->encoding` (`entities.c:542-552`, `:634`, `:675`).
- 2.15.1, which `packages/libxml2-wasm/wasm/build.sh` pins (`LIBXML2_COMMIT`), always passes `XML_ESCAPE_HTML` to `xmlSerializeText` for text (`HTMLtree.c:1021`), whatever the document type.

The same patch restores 2.13.9's `doc->encoding` handling in `xmlsave.c` (`:1046`, `:1380`): a caller's encoding is the document's while it is dumped. So the text fix can read `doc->encoding`, and an explicit `encoding: "HTML"` still writes `&eacute;`.

Found while checking `Attr#value=` against MRI in trails#11885. It predates that PR.

## Acceptance criteria

- [ ] Every row of the table matches the nokogiri column.
- [ ] `toHtml()` on an HTML4 document with no encoding still writes `&eacute;`.
- [ ] The fix is in the libxml2 that `packages/libxml2-wasm/wasm/build.sh` builds (a source patch, as nokogiri patches its own libxml2, or a different pin), not a TypeScript arm in `nativeWriteTo` that `native_write_to` does not have.
- [ ] A trails-only test covers text, including `writeTo` with an explicit `encoding: "HTML"`.
