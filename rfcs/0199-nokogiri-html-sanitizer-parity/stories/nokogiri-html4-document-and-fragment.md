---
title: "nokogiri-html4-document-and-fragment"
status: blocked
updated: 2026-12-04
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps:
  [
    "nokogiri-libxml2-wasm-export-missing-c-functions",
    "nokogiri-libxml2-wasm-export-free-and-hash-scan",
  ]
deps-rfc: []
est-loc: 600
priority: 5
pr: null
claim: "2026-12-04T03:46:26Z"
assignee: "nokogiri-html4-document"
blocked-by: "nokogiri-libxml2-wasm-export-missing-c-functions: libxml2-wasm 0.7.2 exports no htmlReadMemory/htmlParseInNodeContext/htmlNewDoc"
closed-reason: null
---

## Context

`parity:api --package nokogiri` is 312/447. The `html4/` tree is 0/23: `html4/document.rb` (8: `meta_content_type`, `title`, `title=`, `set_metadata_element`, `serialize`, `fragment`, `xpath_doctype`, `parse`), `html4/document_fragment.rb` (2), `html4/encoding_reader.rb` (6), `html4/sax/push_parser.rb` (4), `html4/element_description*.rb` (3). The package is now libxml2-wasm-backed, so libxml2's `htmlReadMemory` / `htmlParseInNodeContext` path may be reachable; if an export is missing, block on `nokogiri-libxml2-wasm-export-missing-c-functions`. Unblocks `html-sanitizer-parser-concerns` (RFC 0123). Measured 2026-11-29 on origin/main d68d501 with `pnpm parity:api --package <pkg> --missing` / `pnpm parity:test --package <pkg>`.

## Acceptance criteria

- [ ] `Nokogiri::HTML4::Document`, `DocumentFragment`, `EncodingReader`, `SAX::PushParser` and `ElementDescription` are ported at their nokogiri paths over libxml2's HTML parser.
- [ ] Un-skip `html_dtd` in `packages/nokogiri/test/xml/test-dtd.test.ts` (`vendor/nokogiri/v1.19.7/test/xml/test_dtd.rb:24-106`), replacing its `XmlDocument.parse(dtdStr)` with the ported `Nokogiri.parse` entry point, as `test_dtd.rb:92` calls `Nokogiri(dtd_str)`.
