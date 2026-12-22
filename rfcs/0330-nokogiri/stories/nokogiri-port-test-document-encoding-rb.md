---
title: "Port nokogiri's test/xml/test_document_encoding.rb"
status: draft
updated: 2026-12-22
rfc: "0330-nokogiri"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/nokogiri/v1.19.7/test/xml/test_document_encoding.rb` is listed `NOT_YET_PORTED` in `packages/nokogiri/parity.config.ts`. trails#11723 added what its serialization tests need: `encoding` read from the C document, raw bytes from `native_write_to`, and UTF-16 in ruby-compat's `encode`. Two ad hoc cases stand in for it in `packages/nokogiri/test/xml/node.trails.test.ts` (ISO-8859-1 bytes, UTF-16 round trip).

A JS string has no encoding tag, so `assert_equal(Encoding::UTF_16, output.encoding)` and the `bytesize` assertions (`test_document_encoding.rb:64-96`) must be read from bytes written by `writeTo`, not from `toXml`'s string.

## Acceptance criteria

- [ ] `packages/nokogiri/test/xml/test-document-encoding.test.ts` ports the file with its test names verbatim, and the `parity.config.ts` row is removed.
- [ ] Tests that need an unported gem (`zip`) are skipped with the reason the repo's convention requires.
- [ ] The two stand-in cases in `node.trails.test.ts` are removed where the ported tests cover them.
