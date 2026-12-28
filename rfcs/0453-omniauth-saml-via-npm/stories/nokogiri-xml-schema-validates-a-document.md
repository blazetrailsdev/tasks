---
title: "Port Nokogiri::XML::Schema, so a document can be validated against an XSD"
status: in-progress
updated: 2026-12-28
rfc: "0453-omniauth-saml-via-npm"
cluster: saml-groundwork
packages: ["nokogiri"]
deps: []
deps-rfc: []
est-loc: 850
priority: null
pr: trails#11975
claim: "2026-12-28T04:25:11Z"
assignee: "nokogiri-xml-schema-validates-a-document"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 8. ruby-saml validates every SAML message against the OASIS schema
(`lib/onelogin/ruby-saml/saml_message.rb:25-32`, `:65-78`): it opens
`lib/schemas/saml-schema-protocol-2.0.xsd` as a `File` and passes that to `Nokogiri::XML::Schema()`.
The `File`'s path becomes the document's URL, and libxml2 resolves the three files it imports against
that URL.

trails has no `Schema`. `packages/nokogiri/parity.config.ts:25` and `:152` exempt
`/xml/schema.rb` and `/xml/test_schema.rb` as "not called by trails". That stops being true.

- Ruby: `vendor/nokogiri/v1.19.7/lib/nokogiri/xml/schema.rb` (140 lines),
  `ext/nokogiri/xml_schema.c` (226), `test/xml/test_schema.rb` (512).
- wasm: `packages/libxml2-wasm/wasm/exported-functions.txt` already lists
  `_xmlSchemaNewDocParserCtxt`, `_xmlSchemaParse`, `_xmlSchemaNewValidCtxt`,
  `_xmlSchemaValidateDoc`, `_xmlSchemaValidateOneElement`, both
  `_xmlSchemaSet…StructuredErrors` functions and `_xmlRegisterInputCallbacks`.
- `packages/nokogiri/lib/extension.ts:314-350` registers the only input provider. It serves
  buffers added by name, not files on disk, so an import needs its file read and added first.
- The upstream test file has 41 tests and uses `test/files/po.xsd` and `po.xml` (98 lines).

## Acceptance criteria

- [ ] `Schema.new`, `.from_document`, `.read_memory`, `#validate`, `#valid?`, `#errors` and
      `#parse_options` are ported with the Rails names' TypeScript spelling, and the
      `Nokogiri::XML::Schema()` function with them.
- [ ] The two `/xml/schema.rb` and `/xml/test_schema.rb` rows are deleted, and
      `test_schema.rb` is ported. A test for a feature that stays unported is an
      `unportedFiles` row naming the test, not a skip.
- [ ] A schema whose document has a file URL resolves an import by relative path, through two levels of
      import. The default parse options forbid the network: a schema that imports an `http:` URL does not fetch it.
      Both cases have a test.
- [ ] Parsing and validating free their wasm allocations, on the error path too.
- [ ] Any schema function that the wasm build turns out not to export is added there in this PR.
