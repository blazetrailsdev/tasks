---
title: "html-sanitizer: compose the six sanitizers from the Rails concerns, not repeated methods"
status: in-progress
updated: 2027-01-02
rfc: "0489-package-rfc-tail"
cluster: null
packages:
  - "html-sanitizer"
deps:
  - nokogiri-html4-document-and-fragment
deps-rfc: []
est-loc: 200
priority: null
pr: trails#12196
claim: "2027-01-02T00:52:15Z"
assignee: "html-sanitizer-parser-concerns"
blocked-by: null
closed-reason: null
---

## Context

rails-html-sanitizer composes its six sanitizers from shared concerns
(`vendor/rails-html-sanitizer/v1.7.2/lib/rails/html/sanitizer.rb:38-420`): `HTML::Concern::ComposedSanitize`,
`Parser::{HTML4,HTML5}`, `Scrubber::{Full,Link,SafeList}` and
`Serializer::UTF8Encode`.

trails now parses each vendor with its own fragment, HTML4 through
`Loofah.html4Fragment` and HTML5 through `Loofah.html5Fragment` (trails#11885).
The concerns are still not modules: `packages/html-sanitizer/lib/sanitizer.ts`
repeats `sanitize`, `parseFragment`, `scrub` and `serialize` in each of the six
classes (`:89`, `:112`, `:145`, `:231`, `:254`, `:287`). Checked against trails `296bd62ad9` on 2026-12-28.

## Acceptance criteria

- The composed-sanitize, parser, scrubber and serializer concerns are ported at
  their Rails names, once each.
- The six sanitizer classes `include()` them as Rails does and hold no copy of
  `sanitize`, `parseFragment`, `scrub` or `serialize`.
