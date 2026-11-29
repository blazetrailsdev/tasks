---
title: "loofah-html4-document-and-fragment"
status: draft
updated: 2026-11-29
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["html-sanitizer"]
deps: ["nokogiri-html4-document-and-fragment", "loofah-concerns-text-and-serialize"]
deps-rfc: []
est-loc: 150
priority: 6
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/loofah/v2.24.0/lib/loofah/html4/document.rb` and `html4/document_fragment.rb` are 0/14 on `parity:api --package loofah`. They subclass `Nokogiri::HTML4::Document` / `DocumentFragment`, which `@blazetrails/nokogiri` does not have yet (see `nokogiri-html4-document-and-fragment`). Measured 2026-11-29 on origin/main d68d501 with `pnpm parity:api --package <pkg> --missing` / `pnpm parity:test --package <pkg>`.

## Acceptance criteria

- [ ] `Loofah::HTML4::Document` / `DocumentFragment` are ported over the nokogiri HTML4 classes, including the concerns from `loofah-concerns-text-and-serialize`.
