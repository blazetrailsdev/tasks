---
title: "nokogiri-libxml2-wasm-xinclude-flags-and-read-io"
status: in-progress
updated: 2026-12-22
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps:
  - nokogiri-libxml2-wasm-export-missing-c-functions
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11702
claim: "2026-12-22T10:50:38Z"
assignee: "nokogiri-libxml2-wasm-export-free-and-hash-scan"
blocked-by: null
closed-reason: null
---

## Context

`packages/nokogiri/lib/xml/document.ts` `processXincludes` and `readIo` stand on libxml2-wasm 0.7.1, which exports neither `xmlXIncludeSetFlags`/`xmlXIncludeProcessTreeFlags` nor `xmlReadIO`. Nokogiri's ext passes `options.to_i` to `xmlXIncludeProcessTreeFlags` (`node.rb:530-536` → `process_xincludes`), so `NOXINCNODE`/`NOBASEFIX` are dropped; `read_io` (`document.rb:86`) reads the whole IO and goes through `readMemory`, dropping `url`/`encoding`.

## Acceptance criteria

- [ ] `processXincludes` passes its flags to libxml2 (upstream export or raw binding).
- [ ] `readIo` streams through `xmlReadIO` honouring `url` and `encoding`.
