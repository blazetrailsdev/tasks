---
title: "nokogiri-port-test-html4-meta-encoding"
status: in-progress
updated: 2026-12-25
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps:
  - nokogiri-html4-document-and-fragment
deps-rfc: []
est-loc: null
priority: null
pr: trails#11851
claim: "2026-12-25T11:44:32Z"
assignee: "nokogiri-port-test-html4-meta-encoding"
blocked-by: null
closed-reason: null
---

## Context

`nokogiri-html4-document` ported `HTML4::Document#meta_encoding`, `#meta_encoding=`, `#meta_content_type`
and `#set_metadata_element` (`vendor/nokogiri/v1.19.7/lib/nokogiri/html4/document.rb:12-64`, `:98-119`) to
`packages/nokogiri/lib/html4/document.ts`. Their upstream tests are not ported. They are in
`vendor/nokogiri/v1.19.7/test/html4/test_document.rb:109-275`, not in `test_document_encoding.rb` as that
story says, and each builds its document with `Nokogiri::HTML4(string)` or `Nokogiri::HTML4::Document.parse`,
which trails#11756 (`nokogiri-html4-document-and-fragment`) adds. Until then
`packages/nokogiri/test/html4/document.trails.test.ts` covers the setters on built documents.

## Acceptance criteria

- [ ] `test_meta_encoding`, `test_meta_encoding_is_strict_about_http_equiv`,
      `test_meta_encoding_handles_malformed_content_charset`, `test_meta_encoding_checks_charset`,
      `test_meta_encoding=`, `test_meta_encoding_without_head`, `test_html5_meta_encoding_without_head` and
      `test_meta_encoding_with_empty_content_type` are ported to
      `packages/nokogiri/test/html4/test-document.test.ts` under their nokogiri names.
- [ ] The meta-encoding cases in `document.trails.test.ts` that the ported tests cover are removed.
