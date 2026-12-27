---
title: "Port Nokogiri::XML::Schema, so a document can be validated against an XSD"
status: draft
updated: 2026-12-26
rfc: "0000-omniauth-saml-via-npm"
cluster: saml-groundwork
packages: ["nokogiri"]
deps: []
deps-rfc: []
est-loc: 750
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 8. ruby-saml validates every SAML message against the OASIS schema
(`lib/onelogin/ruby-saml/saml_message.rb:25-32`, `:65-78`): it changes directory to
`lib/schemas` and builds `Nokogiri::XML::Schema` from `saml-schema-protocol-2.0.xsd`, which
imports three more files by relative path.

trails has no `Schema`. `packages/nokogiri/parity.config.ts:25` and `:152` exempt
`/xml/schema.rb` and `/xml/test_schema.rb` as "not called by trails". That stops being true.

- Ruby: `vendor/nokogiri/v1.19.7/lib/nokogiri/xml/schema.rb` (140 lines),
  `ext/nokogiri/xml_schema.c` (226), `test/xml/test_schema.rb` (512).
- wasm: `packages/libxml2-wasm/wasm/exported-functions.txt` already lists
  `_xmlSchemaNewDocParserCtxt`, `_xmlSchemaParse`, `_xmlSchemaNewValidCtxt`,
  `_xmlSchemaValidateDoc`, `_xmlSchemaValidateOneElement`, both
  `_xmlSchemaSet…StructuredErrors` functions and `_xmlRegisterInputCallbacks`.
- `packages/nokogiri/lib/extension.ts` is where the wasm module is loaded.

## Acceptance criteria

- [ ] `Schema.new`, `.from_document`, `.read_memory`, `#validate`, `#valid?`, `#errors` and
      `#parse_options` are ported with the Rails names' TypeScript spelling, and the
      `Nokogiri::XML::Schema()` function with them.
- [ ] The two `/xml/schema.rb` and `/xml/test_schema.rb` rows are deleted, and
      `test_schema.rb` is ported. A test for a feature that stays unported is an
      `unportedFiles` row naming the test, not a skip.
- [ ] A schema that imports another file by relative path resolves it, and the default parse
      options forbid the network: a schema that imports an `http:` URL does not fetch it.
      Both cases have a test.
- [ ] Parsing and validating free their wasm allocations, on the error path too.
- [ ] Any schema function that the wasm build turns out not to export is added there in this PR.
