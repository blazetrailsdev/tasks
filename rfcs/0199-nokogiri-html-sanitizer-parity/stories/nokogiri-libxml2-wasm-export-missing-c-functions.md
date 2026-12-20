---
title: "nokogiri-libxml2-wasm-export-missing-c-functions"
status: blocked
updated: 2026-12-09
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 400
priority: 1
pr: null
claim: "2026-11-26T15:44:48Z"
assignee: "nokogiri-libxml2-wasm-export-missing-c-functions"
blocked-by: "upstream libxml2-wasm release: 0.7.2 (latest) still exports none of _xmlNewDocFragment, _xmlParseInNodeContext, _xmlReadIO, _xmlXIncludeSetFlags/_xmlXIncludeProcessTreeFlags, _xmlCopyDoc, _xmlDocCopyNode, _xmlCopyNode, _htmlTagLookup (htmlTagLookup pulled in by operator ruling 2026-12-08); a vendored build is the alternative route and is not yet authorised"
closed-reason: null
---

## Context

libxml2-wasm 0.7.1 (`node_modules/libxml2-wasm/lib/libxml2raw.mjs`) exports no `_xmlNewDocFragment`, `_xmlParseInNodeContext`, `_xmlReadIO`, `_xmlXIncludeSetFlags` / `_xmlXIncludeProcessTreeFlags`, `_xmlCopyDoc` or `_xmlDocCopyNode`. Nokogiri's ext calls each: `DocumentFragment.native_new` (`ext/nokogiri/xml_document_fragment.c`), `Node#in_context` (`xml_node.c`, behind `xml/node.rb:1105-1160`), `Document.read_io` (`xml_document.c`), `process_xincludes` (`xml_node.c`, `node.rb:530-536`), `Document#dup` / `Node#dup` (`document_fragment.rb:112-121`). Blocks nokogiri-xml-document-fragment-native-new, nokogiri-xml-node-parse-in-context, nokogiri-libxml2-wasm-xinclude-flags-and-read-io and the `dup` half of nokogiri-xml-document-fragment-instance-methods.

The operator ruled (2026-12-08) that `_htmlTagLookup` is pulled in too: `Nokogiri::HTML4::ElementDescription` (`ext/nokogiri/html4_element_description.c`) is ported over it, not ruled out of scope, for `protocol-nokogiri-dup-inspect-pretty-print` (RFC 0277). libxml-ruby's `Node#copy` (`libxml-node-copy-and-dup`, RFC 0277) needs `_xmlDocCopyNode` / `_xmlCopyNode` from the same build.

### Operator decision (2026-12-20): vendored build authorised

Upstream 0.7.2 still lacks these exports, so build libxml2-wasm in-repo (a
vendored build of the libxml2 sources to wasm, exporting the functions below)
instead of waiting on an upstream release. The build is expensive, so it must
stay out of ordinary CI:

- CI runs the wasm build **only** when the build's own inputs change (its
  sources, build script, export list or toolchain pin), via `paths:` filters,
  and on releases (tag pushes / the release workflow).
- It **never** runs on a PR that does not touch those inputs, and never on an
  untagged push otherwise. Every other job consumes the committed or cached
  build artefact; it does not rebuild.

## Acceptance criteria

- [ ] The vendored libxml2-wasm build is checked in with a reproducible build script and pinned libxml2 and toolchain versions.
- [ ] The CI job that rebuilds it is gated as above: path-filtered to the build inputs, plus releases; a PR that does not touch those paths does not run it (verify on one such PR).

- [ ] A libxml2-wasm release (upstream PR, or a vendored build) exports those six functions, plus `_htmlTagLookup` (`HTML4::ElementDescription`), `_xmlCopyNode` (libxml-ruby `rxml_node_copy`), `_xmlNewDocPI` and `_xmlAddDocEntity` (`nokogiri-processing-instruction-and-entity-decl-new`) and a heap read/write (`getValue` / `setValue`, or `xmlAttribute` / `xmlNode` field accessors) for `nokogiri-attribute-decl-struct-reader` and `nokogiri-libxml2-wasm-node-sibling-writers`.
- [ ] `packages/nokogiri/lib/extension.ts` seats them on `Nokogiri.LibXml2`.
