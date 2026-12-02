---
title: "nokogiri: VersionInfo#to_hash / VERSION_INFO, libxslt warnings arm, XPath error str1"
status: in-progress
updated: 2026-12-02
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11011
claim: "2026-12-02T14:26:39Z"
assignee: "nokogiri-version-info-to-hash-and-xpath-error-str1"
blocked-by: null
closed-reason: null
---

## Context

trails#10996 ported `Nokogiri::VersionInfo` (`packages/nokogiri/lib/version/info.ts`) and `XML::XPath::SyntaxError#to_s`, and left three things short of nokogiri:

- `VersionInfo#to_hash`, `#to_markdown` and the `Nokogiri::VERSION_INFO` constant (`vendor/nokogiri/v1.19.7/lib/nokogiri/version/info.rb:103-190`, `:224`) are not ported. `Nokogiri.libxml2_patches` (`info.rb:211-217`) therefore reads `Nokogiri.LIBXML2_PATCHES` where nokogiri reads `Nokogiri::VERSION_INFO["libxml"]["patches"]`. `test/test_version.rb` reads only `VERSION_INFO`, so none of it is ported.
- `info.rb:197-199` warns each `instance.warnings` entry at load. libxml2-wasm has no libxslt, so `LIBXSLT_COMPILED_VERSION` / `LIBXSLT_LOADED_VERSION` are not seated and `warnings` raises on the unset seat. The load-time `warn` loop is not ported. Whether the libxslt arm is seated, guarded or left raising needs an operator decision.
- libxml2 hands the failing expression to an XPath error as `str1` (`xmlXPathErr`, read back by `noko_xml_syntax_error__wrap`, `vendor/nokogiri/v1.19.7/ext/nokogiri/xml_syntax_error.c:45-84`), so nokogiri renders `ERROR: Invalid expression: //foo(`. `packages/nokogiri/lib/xml/xpath/evaluator.ts` raises without it, so trails renders `ERROR: Invalid expression`.

## Acceptance criteria

- [ ] `to_hash`, `to_markdown` and `VERSION_INFO` are ported, and `libxml2Patches` reads `VERSION_INFO` as `info.rb:213` does.
- [ ] The libxslt arm of `warnings` is settled and the load-time `warn` loop is ported or permanently receipted.
- [ ] An XPath syntax error carries the expression in `str1`, and `XPath::SyntaxError#to_s` renders it.
