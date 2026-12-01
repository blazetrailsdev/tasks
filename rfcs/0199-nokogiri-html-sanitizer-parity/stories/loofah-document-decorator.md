---
title: "loofah: DocumentDecorator decorates nodes with ScrubBehavior modules"
status: closed
updated: 2026-12-01
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "FALSIFIED: shipped in trails#10978 (DocumentDecorator#initialize inlined into Loofah::XML::Document; ScrubBehavior modules this-typed)"
---

## Context

`Loofah::DocumentDecorator#initialize` (`vendor/loofah/v2.25.3/lib/loofah/concerns.rb:89-93`) registers `ScrubBehavior::Node` / `ScrubBehavior::NodeSet` with `decorators(Nokogiri::XML::Node)` / `decorators(Nokogiri::XML::NodeSet)`, so every node of a Loofah document answers `scrub!`. `Loofah::XML::Document` (`xml/document.rb:9-12`) and the HTML4/HTML5 documents include it. In trails, `ScrubBehavior.Node.scrubBang(self, scrubber)` (`packages/html-sanitizer/lib/loofah/concerns.ts`) is a free function taking the receiver first, so it cannot be handed to `XmlDocument#decorators` (which `extend`s each node, `packages/nokogiri/lib/xml/document.ts` `decorate`), and `Loofah::XML::Document`'s constructor (`lib/loofah/xml/document.ts`) is unported: `parity:api --package loofah` reports `xml/document.rb initialize → constructor` missing.

## Acceptance criteria

- [ ] `ScrubBehavior.Node` / `ScrubBehavior.NodeSet` are plain-object modules whose `scrubBang` reads `this`, and every caller (`sanitizer.ts`, `loofah.ts`) calls `node.scrubBang(...)` on a decorated node.
- [ ] `Loofah::XML::Document` has a constructor inlining `DocumentDecorator#initialize` (`@inlinedFrom`), and `xml/document.rb` is 2/2 on `parity:api --package loofah`.
