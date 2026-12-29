---
title: "nokogiri-to-html-drops-control-characters"
status: draft
updated: 2026-12-29
rfc: "0330-nokogiri"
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

`XML::Node#toHtml` keeps control characters that XML does not allow, where nokogiri drops them. `title` and the content are both `"a\u0001b"`, set through `Node#set` and `Node#content=`, on nokogiri 1.19.4 (libxml2 2.13.9):

| document | trails `toHtml()`                      | nokogiri `to_html`     |
| -------- | -------------------------------------- | ---------------------- |
| HTML4    | `<i title="a\u0001b">a&#65533;b</i>`   | `<i title="ab">ab</i>` |
| XML      | `<i title="a&#xFFFD;b">a&#65533;b</i>` | `<i title="ab">ab</i>` |

In a URI attribute of an HTML4 document, trails writes `%01` and nokogiri writes nothing.

`Node#to_html` is `vendor/nokogiri/v1.19.7/lib/nokogiri/xml/node.rb:1444-1446`. The difference is inside libxml2:

- 2.13.9, which nokogiri bundles (`vendor/nokogiri/v1.19.7/dependencies.yml:3`), escapes with `xmlEncodeEntitiesInternal`, whose last arm (`entities.c`, `else if (IS_BYTE_CHAR(*cur))`) writes nothing for a byte that is not an XML character.
- 2.15.1, which `packages/libxml2-wasm/wasm/build.sh` pins, escapes with `xmlEscapeText` / `xmlSerializeText` (`xmlIO.c:175`, `:305`), whose tables replace it with U+FFFD, or keep it in an HTML attribute.

Found while comparing the HTML attribute serializer with MRI for `sanitize-malicious-html-tests`. `packages/libxml2-wasm/wasm/patches/` now carries a libxml2 patch, so a second one goes there.

## Acceptance criteria

- [ ] Every row of the table, and the URI attribute case, matches nokogiri.
- [ ] The fix is a patch in `packages/libxml2-wasm/wasm/patches/`, listed in `Nokogiri.LIBXML2_PATCHES`, not a TypeScript arm in `nativeWriteTo`.
- [ ] A trails-only test covers text and attributes.
