---
title: "loofah-html4-document-and-fragment"
status: in-progress
updated: 2026-12-26
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["html-sanitizer"]
deps: ["nokogiri-html4-document-and-fragment", "loofah-concerns-text-and-serialize"]
deps-rfc: []
est-loc: 150
priority: 6
pr: trails#11885
claim: "2026-12-26T12:44:33Z"
assignee: "loofah-html4-document-and-fragment"
blocked-by: null
closed-reason: null
---

## Context

`vendor/loofah/v2.24.0/lib/loofah/html4/document.rb` and `html4/document_fragment.rb` are 0/14 on `parity:api --package loofah`. They subclass `Nokogiri::HTML4::Document` / `DocumentFragment`, which `@blazetrails/nokogiri` does not have yet (see `nokogiri-html4-document-and-fragment`). Measured 2026-11-29 on origin/main d68d501 with `pnpm parity:api --package <pkg> --missing` / `pnpm parity:test --package <pkg>`.

## Acceptance criteria

- [ ] `Loofah::HTML4::Document` / `DocumentFragment` are ported over the nokogiri HTML4 classes, including the concerns from `loofah-concerns-text-and-serialize`.
- [ ] The HTML4 examples of `vendor/loofah/v2.25.3/test/integration/test_scrubbers.rb` are ported into `packages/html-sanitizer/test/loofah/integration/test-scrubbers.test.ts`: the `is a shortcut for parse-and-scrub` examples under `#scrub_document`, `#scrub_html4_document`, `#scrub_fragment` and `#scrub_html4_fragment` (`:84-150`), and the HTML4 classes' `only scrub subtree` / `only scrub subtrees` (`:165` onward), so `pnpm parity:test --package loofah` lists none missing.
