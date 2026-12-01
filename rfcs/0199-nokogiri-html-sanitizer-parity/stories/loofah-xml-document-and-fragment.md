---
title: "loofah-xml-document-and-fragment"
status: in-progress
updated: 2026-12-01
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["html-sanitizer"]
deps: []
deps-rfc: []
est-loc: 100
priority: 4
pr: trails#10978
claim: "2026-12-01T18:56:39Z"
assignee: "html-sanitizer-port-sanitizer-test-safe-list"
blocked-by: null
closed-reason: null
---

## Context

`vendor/loofah/v2.24.0/lib/loofah/xml/document.rb` (0/2: `initialize`, `scrub!`) and `xml/document_fragment.rb` (0/1: `parse`) are unported, as are `scrubbers.rb`'s `remove_blank_text_nodes` and `scrubber_symbols` (2/4). Measured 2026-11-29 on origin/main d68d501 with `pnpm parity:api --package <pkg> --missing` / `pnpm parity:test --package <pkg>`.

## Acceptance criteria

- [ ] `Loofah::XML::Document` and `Loofah::XML::DocumentFragment` are ported over `@blazetrails/nokogiri`'s XML classes.
- [ ] The two `scrubbers.rb` methods are ported.
