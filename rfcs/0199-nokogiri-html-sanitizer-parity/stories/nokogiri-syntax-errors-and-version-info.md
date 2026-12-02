---
title: "nokogiri-syntax-errors-and-version-info"
status: in-progress
updated: 2026-12-02
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: []
deps-rfc: []
est-loc: 200
priority: 4
pr: trails#10996
claim: "2026-12-02T00:56:41Z"
assignee: "html-sanitizer-foreign-content-style-scrubbing"
blocked-by: null
closed-reason: null
---

## Context

`parity:api --package nokogiri`: `xml/syntax_error.rb` 9/17 (`domain`, `code`, `path`, `str1`, `to_s`, `level_to_s`, `nil_or_zero?`, `location_to_s`), `xml/xpath/syntax_error.rb` 0/1 (`to_s`), `version/info.rb` 2/20 (`jruby?`, `windows?`, `ruby_minor`, `engine`, `loaded_/compiled_libxml_version`, `loaded_/compiled_libxslt_version`, `libxml2?`, `libxml2_has_*?`, `libxslt_has_datetime?`, `libxml2_using_packaged?`, `libxml2_precompiled?`, `warnings`, `uses_gumbo?`). `nokogiri-version-info-libxml2-predicate` (RFC 0123) covers `libxml2?` only. Measured 2026-11-29 on origin/main d68d501 with `pnpm parity:api --package <pkg> --missing` / `pnpm parity:test --package <pkg>`.

## Acceptance criteria

- [ ] The `SyntaxError` readers/formatters and `XPath::SyntaxError#to_s` are ported.
- [ ] `VersionInfo` ports every listed predicate/reader, answering for the libxml2-wasm build.
