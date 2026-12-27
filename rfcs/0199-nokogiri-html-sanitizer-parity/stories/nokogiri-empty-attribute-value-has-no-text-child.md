---
title: "An attribute set to an empty string has no text child"
status: in-progress
updated: 2026-12-27
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trails#11945
claim: "2026-12-27T17:19:25Z"
assignee: "nokogiri-empty-attribute-value-has-no-text-child"
blocked-by: null
closed-reason: null
---

## Context

An attribute set to `""` has no text child in trails. In Nokogiri it has one empty Text child.

Checked against the nokogiri 1.19.4 gem, reading `attribute.children.length`:

| Input                                                               | Nokogiri  | trails    |
| ------------------------------------------------------------------- | --------- | --------- |
| `node["z"] = ""` on an XML element                                  | 1         | 0         |
| `HTML5.fragment("<a b='' c d=1>x</a>")`, attributes `b` / `c` / `d` | 1 / 1 / 1 | 0 / 0 / 1 |

Parsed XML (`<r a=''/>`) and `Attr#value=` already give 1. The serialized output is the same in both.

C passes the empty string through: `set` calls `xmlSetNsProp(node, ns, local_name, c_value)` (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_node.c:1292`), and `append_property` builds `xmlNewDocText(doc, value)` for any non-NULL value (`vendor/nokogiri/v1.19.7/ext/nokogiri/gumbo.c:142`).

`Node#set` (`packages/nokogiri/lib/xml/node.ts:790`) and `buildTree` (`packages/nokogiri/lib/gumbo.ts:130`) call libxml2-wasm's own `xmlSetNsProp` wrapper, whose string helper passes NULL for `""`. `packages/nokogiri/lib/extension.ts` already works around the same helper for `xmlNewNs` and `xmlNewDocComment` by setting the struct field afterwards. Its `withCStrings` passes `""` as an empty C string.

`nokogiri-gumbo-append-property` replaces the `buildTree` call, but not the one in `Node#set`.

## Acceptance criteria

- [ ] `node.set("z", "")` and an HTML5-parsed empty attribute each have one empty Text child, with a test for each that fails before the change.
- [ ] `xmlSetNsProp` reaches libxml2 with an empty C string for `""`.
- [ ] Every other libxml2-wasm string wrapper `packages/nokogiri/lib` calls directly is checked for the same NULL, and the ones where C passes `""` are fixed the same way.
