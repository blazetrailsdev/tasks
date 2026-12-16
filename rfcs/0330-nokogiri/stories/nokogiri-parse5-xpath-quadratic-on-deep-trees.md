---
title: "nokogiri-parse5-xpath-quadratic-on-deep-trees"
status: draft
updated: 2026-12-16
rfc: "0330-nokogiri"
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
closed-reason: null
---

## Context

`ActionText::PlainTextConversionTest` "deeply nested tags are converted"
(`vendor/rails/v8.1.4.1/actiontext/test/unit/plain_text_conversion_test.rb:123-134`) nests 10_000
divs. With the parse5 tree walks iterative (trails#11495), the test no longer overflows the stack,
but `Content.new` takes about 50s at that depth. Measured on the 10_000-level fragment:

- `source.css("action-text-attachment")` (XPath `//action-text-attachment`): about 2.5s. The
  evaluator's `order` (`packages/nokogiri/lib/xml/xpath/evaluator.ts`, document-order index) calls
  `namespaces(n)` for every node, and `parse5InScopeNamespaces`
  (`packages/nokogiri/lib/xml/xpath-context.ts:88-104`) walks every ancestor, so the index costs
  O(n·depth).
- `AttachmentGallery.selector()` (`div:has(a + a)`,
  `packages/actiontext/lib/attachment-gallery.ts:63-64`): about 59s. It scans the descendants of
  every div.

libxml2 does the same algorithmic work in C, so Rails finishes in well under a second.

## Acceptance criteria

- [ ] In-scope namespace resolution on the parse5 path is O(1) amortized per node, with no stale
      cache after a mutation.
- [ ] `:has` / descendant XPath steps over parse5 avoid per-node re-scans where they can.
- [ ] "deeply nested tags are converted" in
      `packages/actiontext/test/unit/plain-text-conversion.test.ts` runs at 10_000 levels within the
      default vitest timeout, and its `BLOCKED` skip is removed.
