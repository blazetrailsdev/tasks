---
title: "nokogiri-sax-resolves-local-external-entities"
status: done
updated: 2026-12-25
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11863
claim: "2026-12-25T20:14:43Z"
assignee: "nokogiri-create-entity-structured-error-func"
blocked-by: null
closed-reason: null
---

## Context

nokogiri with `replace_entities = true` reads a local external entity (`<!ENTITY local SYSTEM "/path">`) from disk during the parse: `vendor/nokogiri/v1.19.7/test/xml/sax/test_parser.rb:749-768`, "resolves local external entities when replace_entities is true".

trails cannot. libxml2-wasm has no file system, and its input provider callbacks are synchronous, while trails reads files with async fs only. `preloadInputFile` (`packages/nokogiri/lib/extension.ts`) reads one named file ahead of the parse for `ParserContext.file` (`packages/nokogiri/lib/xml/sax/parser-context.ts`), but nothing reads the files a document's own entity declarations name. The library therefore calls the `error` handler or drops the entity where nokogiri emits its text.

`preloadInputFile` also serves each file once (`inputProvider.open` removes the buffer), and libxml2 opens this test's entity twice. The port of the test in `packages/nokogiri/test/xml/sax/test-parser.test.ts` registers its own `XmlBufferInputProvider` for the temp file, so it passes without the library resolving anything.

`nokogiri-xml-parse-dtdload-resolves-external-dtd` covers the external DTD of a DOM parse, not entities.

## Acceptance criteria

- [ ] A SAX parse with `replaceEntities = true` can resolve a local external entity without the caller registering an input provider. The file read stays async, ahead of the synchronous libxml2 callbacks, and network entities are still not fetched.
- [ ] An entity referenced more than once resolves each time.
- [ ] "resolves local external entities when replace_entities is true" runs without `XmlBufferInputProvider` or `xmlRegisterInputProvider`.
