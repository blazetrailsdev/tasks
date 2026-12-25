---
title: "nokogiri-create-entity-structured-error-func"
status: done
updated: 2026-12-25
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11863
claim: "2026-12-25T20:14:43Z"
assignee: "nokogiri-create-entity-structured-error-func"
blocked-by: null
closed-reason: null
---

## Context

`noko_xml_document__create_entity` (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_document.c:555-568`) wraps `xmlAddDocEntity` in `noko__structured_error_func_save_and_set` / `noko__structured_error_func_restore`, collecting errors into `rb_errors` for `SyntaxError.aggregate`. The vendored libxml2-wasm build exports no `xmlSetStructuredErrorFunc`, so `Document#createEntity` (`packages/nokogiri/lib/xml/document.ts`, trails#11689) passes an empty list. The pinned libxml2 2.15.1's `xmlAddEntity` (`entities.c:185`) raises no structured error, so no result differs today. The export belongs in the batch of `nokogiri-libxml2-wasm-export-free-and-hash-scan`, because each export change regenerates `libxml2raw.mjs`.

## Acceptance criteria

- [ ] `packages/libxml2-wasm/wasm/exported-functions.txt` exports `xmlSetStructuredErrorFunc`, and `packages/nokogiri/lib/extension.ts` seats it.
- [ ] `Document#createEntity` saves, sets and restores the structured error handler around `xmlAddDocEntity`, as the C does, and its `@missingRailsCall` receipts are removed.
