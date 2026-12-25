---
title: "SAX::ParserContext.file on a directory reports libxml2's Is a directory error"
status: done
updated: 2026-12-25
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: ["nokogiri-xml-sax-parser-and-context"]
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11863
claim: "2026-12-25T20:14:43Z"
assignee: "nokogiri-create-entity-structured-error-func"
blocked-by: null
closed-reason: null
---

## Context

`Nokogiri::XML::SAX::ParserContext.file` hands the path to `xmlCreateFileParserCtxt` (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_sax_parser_context.c:143-163`). libxml2 opens a directory successfully and fails on the first read with `EISDIR`, so `parse_with` sends the document two errors and returns nil. Run on MRI with nokogiri 1.19.4 (libxml2 2.13.9), `ParserContext.file("/tmp").parse_with(parser)` gives:

    [:error, "Is a directory\n"]
    [:error, "Document is empty\n"]
    nil

trails sends only `Document is empty`. `preloadInputFile` (`packages/nokogiri/lib/extension.ts:206-212`, trails#11743) registers an empty buffer when the path is a directory, so libxml2 reads end-of-file instead of a read error. `SAX::Parser#parse_file` is not affected: it raises `Errno::EISDIR` itself (`vendor/nokogiri/v1.19.7/lib/nokogiri/xml/sax/parser.rb`).

`nokogiri-preload-input-file-scoped-to-one-parse` changes the lifetime of the same preloaded buffers; it does not cover this error.

## Acceptance criteria

- [ ] Reading a preloaded directory fails inside libxml2 with its `XML_IO_EISDIR` error, in place of the empty buffer `preloadInputFile` registers.
- [ ] `(await ParserContext.file(<directory>)).parseWith(parser)` sends the document `Is a directory\n` and returns null. The second error above is libxml2 2.13.9's. The pinned 2.15.1 counts a fatal I/O code (1500-1599) as catastrophic (`error.c`, `xmlIsCatastrophicError`), and `xmlCtxtVErr` (`parserInternals.c`) then drops every later error, `Document is empty\n` included.
- [ ] A test in `packages/nokogiri/test/xml/sax/parser-context.trails.test.ts` asserts that this is the only error.
