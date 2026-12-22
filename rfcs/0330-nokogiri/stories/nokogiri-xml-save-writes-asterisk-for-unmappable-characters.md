---
title: "nokogiri-xml-save-writes-asterisk-for-unmappable-characters"
status: draft
updated: 2026-12-22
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

Serializing an XML document to a charset libxml2 converts through iconv replaces every character the charset lacks with `*`, silently losing data. Nokogiri writes a numeric character reference.

`Document.parse("<r>é€あ</r>").root.toXml({ encoding })` in trails, against nokogiri 1.19.4 on ruby 3.3 (both read back as UTF-8):

| encoding   | trails        | nokogiri                       |
| ---------- | ------------- | ------------------------------ |
| Shift_JIS  | `<r>**あ</r>` | `<r>&#233;&#8364;あ</r>`       |
| EUC-JP     | `<r>**あ</r>` | `<r>é&#8364;あ</r>`            |
| ISO-8859-2 | `<r>é**</r>`  | `<r>é&#8364;&#12354;</r>`      |
| KOI8-R     | `<r>***</r>`  | `<r>&#233;&#8364;&#12354;</r>` |

US-ASCII, ISO-8859-1 and windows-1252 are correct in both. `toXml({ encoding: "Big5" })` raises `Unsupported save encoding "Big5"`.

Cause to confirm: emscripten's libc is musl, whose `iconv` substitutes `*` for an unmappable character and succeeds, where glibc fails with `EILSEQ`. libxml2 writes the character reference only when the converter reports that failure. The wasm is built by `packages/libxml2-wasm/wasm/build.sh`. The output reaches the IO through `nativeWriteTo` (`packages/nokogiri/lib/xml/node.ts`), which ports `native_write_to` (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_node.c:1737-1770`). It predates trails#11723, whose review found it.

## Acceptance criteria

- [ ] A character the target charset lacks is written as `&#N;` for every row of the table, matching the nokogiri column.
- [ ] A test covers Shift_JIS, EUC-JP, ISO-8859-2 and KOI8-R.
- [ ] Big5 either serializes or its limit is recorded with a story or an operator ruling.
