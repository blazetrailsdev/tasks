---
title: "Preloaded DTD bytes serve only the parse they were read for"
status: done
updated: 2026-12-25
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: trails#11863
claim: "2026-12-25T20:14:43Z"
assignee: "nokogiri-create-entity-structured-error-func"
blocked-by: null
closed-reason: null
---

## Context

libxml2 opens an external DTD during each parse (`xmlFileOpenSafe`, libxml2 2.15.1 `xmlIO.c:902-930`). trails awaits `Nokogiri.LibXml2.preloadInputFile(filename)` first (`packages/nokogiri/lib/extension.ts`, trails#11702), and the bytes are dropped when libxml2 opens them. If the parse that follows never opens the file (no `DTDLOAD`, or a parse error before the DOCTYPE), the bytes stay in memory and serve a later parse that did not preload, even if the file has changed since.

## Acceptance criteria

- [ ] Preloaded bytes cannot serve any parse but the one they were read for.
- [ ] A test preloads a DTD, parses without `DTDLOAD`, then parses with `DTDLOAD` and no preload, and gets a null `externalSubset`.
- [ ] `docs/porting/runtime-facts.md` states the lifetime.
