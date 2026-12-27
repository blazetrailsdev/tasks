---
title: "SAX Parser#parseFile resolves local external entities"
status: in-progress
updated: 2026-12-26
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11907
claim: "2026-12-26T22:58:34Z"
assignee: "nokogiri-document-finalizer-frees-pinned-nodes"
blocked-by: null
closed-reason: null
---

## Context

`SAX::Parser#parse_file` (`vendor/nokogiri/v1.19.7/lib/nokogiri/xml/sax/parser.rb:187-195`) yields the context and then calls `ctx.parse_with(self)`, during which libxml2 opens any local external entity when `replace_entities` is true.

trails reads files async and libxml2's input callbacks are sync, so trails#11863 has the caller name the entity files and run the parse inside `Nokogiri.LibXml2.preloadInputFile(parse, ...filenames)` (`packages/nokogiri/lib/extension.ts`, `docs/porting/runtime-facts.md`). `Parser#parseFile` (`packages/nokogiri/lib/xml/sax/parser.ts:113-128`) cannot take that step: it is async, and `preloadInputFile` takes a sync callback. A `parseFile` with `replaceEntities = true` therefore drops the entity where Ruby emits its text. The workaround is `ParserContext.file` plus a wrapped `parseWith`.

`parseFile` already awaits, so it can read the entity files the document declares before it calls `parseWith`.

## Acceptance criteria

- [ ] `parser.parseFile(file, encoding, (ctx) => (ctx.replaceEntities = true))` emits the text of a local external entity the document declares, each time it is referenced, without the caller naming the entity's file.
- [ ] With `replaceEntities` false, no entity file is read. Network entities are never fetched.
- [ ] A relative system id resolves against the document's path, as libxml2 does.
- [ ] A test covers each of these, with expected values from Ruby.
