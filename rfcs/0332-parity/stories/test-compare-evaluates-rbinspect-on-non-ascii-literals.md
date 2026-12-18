---
title: "test-compare-evaluates-rbinspect-on-non-ascii-literals"
status: draft
updated: 2026-12-18
rfc: "0332-parity"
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

`packages/parity/lib/test-compare` evaluates a template-literal test name statically. When the interpolation calls `rbInspect` on a non-ASCII string (``it(`keeps the host of ${rbInspect(input)} pct-encoded`)`` with `input = "http://\u200b.example/"`), it records the name as `keeps the host of <expr> pct-encoded`, though `rbInspect` returns the same string as Ruby's `inspect`. `packages/addressable/test/uri-spec.test.ts` ("when parsed with a host IDNA rejects") has to carry each inspected name as a literal in its table to work around this. The Ruby side is `vendor/addressable/addressable-2.10.0/spec/addressable/uri_spec.rb:1234`.

## Acceptance criteria

- The TS test extractor evaluates `rbInspect(<string literal>)` for non-ASCII literals, as it already does for ASCII ones.
- The `inspected` column in the addressable IDNA-rejects table is replaced by `rbInspect(input)`, and parity:test still matches all ten names.
