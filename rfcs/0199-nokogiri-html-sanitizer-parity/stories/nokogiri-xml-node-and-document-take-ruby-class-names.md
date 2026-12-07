---
title: "nokogiri: XmlNode/XmlDocument become Node/Document"
status: in-progress
updated: 2026-12-07
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: []
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11216
claim: "2026-12-07T03:24:19Z"
assignee: "nokogiri-xml-node-and-document-take-ruby-class-names"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package nokogiri` reports inheritance 16/32. Twelve of the 16 misses trace to two TS class names that differ from Ruby's:

- `Nokogiri::XML::Node` is `XmlNode` (`packages/nokogiri/lib/xml/node.ts`), so the comparer finds no TS `Node` (`ts-class-missing`), and every `XML::Node` subclass reads as a super mismatch (`Node` vs `XmlNode`): `Attr`, `AttributeDecl`, `CharacterData`, `DocumentFragment`, `DTD`, `ElementDecl`, `EntityDecl`, `EntityReference`, `ProcessingInstruction`.
- `Nokogiri::XML::Document` is `XmlDocument` (`packages/nokogiri/lib/xml/document.ts`, `ts-class-missing`).

About 450 references across ~60 files (`grep -rw 'XmlNode\|XmlDocument' packages --include=*.ts`).

## Acceptance criteria

- [ ] The classes are declared `Node` and `Document` in their files, and every importer in `packages/` uses the Ruby names (aliasing on import where a file already has a `Node`/`Document` in scope).
- [ ] `pnpm parity:api --package nokogiri` reports none of the 11 rows above among its inheritance mismatches.
