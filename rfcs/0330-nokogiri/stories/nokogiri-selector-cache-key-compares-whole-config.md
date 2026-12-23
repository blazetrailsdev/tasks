---
title: "nokogiri-selector-cache-key-compares-whole-config"
status: draft
updated: 2026-12-23
rfc: "0330-nokogiri"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`SelectorCache.key` is `[selector, visitor.config]`
(`vendor/nokogiri/v1.19.7/lib/nokogiri/css/selector_cache.rb:40-42`), and Ruby's Hash compares the
whole `config` hash (`css/xpath_visitor.rb:98-100`). The port
(`packages/nokogiri/lib/css/selector-cache.ts`, `key`) finds a stored key by comparing `builtins`,
`doctype`, `prefix` and `namespaces` by name. A visitor subclass that overrides `config()` to add a
field gets the cached XPath of a visitor that differs only in that field. Nothing in the repo adds
one.

trails#11769 left this as a known limit. Two versions that compare every field were tried, a
recursive hash comparison and a loop over `Object.keys(config)` with `namespaces` apart. They made
`DocumentFragment#css` on a text message 17% and 14% slower than the merged code.

## Acceptance criteria

- `key` tells apart any two visitors whose `config()` differ in any field, as Ruby's does, with a
  `*.trails.test.ts` case that uses a visitor subclass adding a field to `config()`.
- `scripts/bench/nokogiri-html5-fragment.mts` is quoted for `SelectorCache.get(key)` and
  `DocumentFragment#css (text)` before and after, and the `@perf` receipts match it.
- A selector that fails to parse still leaves nothing in the cache.
