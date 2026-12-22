---
title: "nokogiri-xml-parse-dtdload-resolves-external-dtd"
status: in-progress
updated: 2026-12-22
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11702
claim: "2026-12-22T10:50:38Z"
assignee: "nokogiri-libxml2-wasm-export-free-and-hash-scan"
blocked-by: null
closed-reason: null
---

## Context

`Nokogiri::XML::Document.parse(xml, url) { |config| config.dtdload }` loads the document's external DTD, and `Document#external_subset` then answers it: `test_external_subset` and `test_create_external_subset_fails_with_existing_subset` (`vendor/nokogiri/v1.19.7/test/xml/test_document.rb:295-312`) parse `test/files/staff.xml`, whose DOCTYPE names `staff.dtd`, and assert `doc.external_subset` is set. `external_subset` reads `doc->extSubset` (`ext/nokogiri/xml_node.c:918-934`).

trails ports the reader (`XmlNode#externalSubset`, `packages/nokogiri/lib/xml/node.ts`), and it answers `null` after `Document.parse(STAFF, XML_FILE, undefined, undefined, (config) => config.dtdload())`: libxml2-wasm has no filesystem, so `staff.dtd` is never resolved and `extSubset` stays 0. libxml2-wasm 0.7.2 exports `xmlRegisterInputProvider` / `xmlCleanupInputProvider` (`node_modules/libxml2-wasm/lib/libxml2.mjs`), whose `match` / `open` / `read` / `close` callbacks are synchronous, while trails reads files with async fs only.

Both tests are `it.skip` under `// BLOCKED: nokogiri-xml-document-subset-version-dup-surface` in `packages/nokogiri/test/xml/test-document.test.ts` ("external subset", "create external subset fails with existing subset"; the second also needs `create_external_subset`, which waits on `nokogiri-libxml2-wasm-export-missing-c-functions`).

## Acceptance criteria

- [ ] A parse with `DTDLOAD` set resolves the external DTD relative to the document URL, and `externalSubset` answers the `DTD`.
- [ ] The file read stays async: decide where the DTD bytes are read ahead of the synchronous libxml callbacks, and cite the nokogiri / libxml2 `file:line` for the lookup it replaces.
- [ ] "external subset" runs unskipped.
