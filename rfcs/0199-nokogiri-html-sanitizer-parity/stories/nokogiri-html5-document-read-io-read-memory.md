---
title: "nokogiri-html5-document-read-io-read-memory"
status: in-progress
updated: 2026-12-02
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11005
claim: "2026-12-02T11:04:56Z"
assignee: "nokogiri-html5-document-read-io-read-memory"
blocked-by: null
closed-reason: null
---

## Context

`HTML5::Document.read_io` / `.read_memory` (`vendor/nokogiri/v1.19.7/lib/nokogiri/html5/document.rb`) raise `ArgumentError` for the wrong input kind and parse otherwise. `packages/nokogiri/lib/html5/document.ts` ports neither. Blocks `test_document_io`, `test_document_memory`, `test_document_io_failure`, `test_document_memory_failure` (`test/html5/test_api.rb:189-209`).

## Acceptance criteria

- [ ] `Document.readIo` and `Document.readMemory` are ported with nokogiri's names, arities and `ArgumentError`s.
- [ ] The four `BLOCKED: nokogiri-html5-document-read-io-read-memory` tests run.
