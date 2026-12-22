---
title: "nokogiri: export the remaining C functions from the vendored libxml2-wasm in one batch"
status: in-progress
updated: 2026-12-22
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11702
claim: "2026-12-22T10:50:38Z"
assignee: "nokogiri-libxml2-wasm-export-free-and-hash-scan"
blocked-by: null
closed-reason: null
---

## Context

The vendored libxml2-wasm build (`packages/libxml2-wasm/wasm/exported-functions.txt`, trails#11647) exports only the functions its first story listed. The stories below each need more. Every export change regenerates the committed `libxml2raw.mjs`, so separate PRs would conflict on it. The operator approved one batch (2026-12-21).

Functions to export, by the story that needs them:

- this story: `xmlFreePropList`, `xmlFreeNs` (`dealloc_node_i2`, `vendor/nokogiri/v1.19.7/ext/nokogiri/xml_document.c:10,13`) and `xmlHashScan` (`DTD#entities` / `notations` / `attributes` / `elements`, `ext/nokogiri/xml_dtd.c:53,76,99,122`)
- `nokogiri-html4-document-and-fragment`, `nokogiri-html4-document`: `htmlReadMemory`, `htmlReadIO`, `htmlNewDoc`, `htmlEntityLookup`, `htmlNodeDump`
- `nokogiri-libxml2-wasm-sax-handler`: `xmlCreateMemoryParserCtxt`, `xmlCreateIOParserCtxt`, `xmlCreateFileParserCtxt`, `xmlCreatePushParserCtxt`, `xmlParseDocument`, `xmlParseChunk`, `xmlCtxtGetOptions`, `xmlCtxtSetOptions`, `xmlCtxtGetLastError`, `xmlSwitchEncodingName`, `xmlSAX2GetEntity`, `xmlSAX2StartDocument`, `htmlCreateMemoryParserCtxt`, `htmlCreateFileParserCtxt`, `htmlCreatePushParserCtxt`, `htmlParseDocument`, `htmlParseChunk`
- `nokogiri-libxml2-wasm-nsdef-write-and-create-int-subset`, `nokogiri-xml-document-subset-version-dup-surface`: `xmlCreateIntSubset`, `xmlNewDtd`
- `nokogiri-libxml2-wasm-replace-node`, `nokogiri-do-xinclude-safe-copy-arm`: `xmlReplaceNode`
- `nokogiri-libxml2-wasm-encode-special-chars`: `xmlEncodeSpecialChars`
- `nokogiri-relink-namespace-qname-and-nsdef-arms`: `xmlSplitQName2`, `xmlNodeSetName`
- `nokogiri-node-get-calls-xml-get-prop`: `xmlGetProp`, `xmlGetNsProp`, `xmlGetNoNsProp`
- `nokogiri-xml-document-url-encoding-from-c-doc`: `xmlStrdup`
- `libxml-ruby-libxml2-wasm-node-c-functions`: `xmlNodeAddContent`, `xmlIsBlankNode`, `xmlNodeGetSpacePreserve`, `xmlNodeSetSpacePreserve`, `xmlNodeDumpOutput`, `xmlNodeGetBase`, `xmlBuildURI`

`xmlFree` is a function pointer that defaults to `free`, and `_free` is already exported. `htmlParseInNodeContext` is not a libxml2 function: nokogiri parses HTML fragments with `xmlParseInNodeContext`, already exported.

## Acceptance criteria

- [ ] `exported-functions.txt` adds every function above. `build.sh` regenerates the build, and the `libxml2-wasm` workflow is green.
- [ ] A function the pinned libxml2 does not have is left out, and the story that needs it is updated with what it should call instead.
- [ ] `packages/nokogiri/lib/extension.ts` seats them on `Nokogiri.LibXml2`, typed in `lib/namespaces.ts`.
- [ ] `deallocNodeI2` and `DTD#attributes` call `xmlFreePropList`, `xmlFreeNs` and `xmlHashScan` as the C does, and their `@missingRailsCall` receipts are removed. The other callers belong to their own stories.
- [ ] The PR states the change in size of `libxml2raw.mjs`.
