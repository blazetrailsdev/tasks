---
title: "interpolation-union-drops-pattern-flags"
status: draft
updated: 2026-12-22
rfc: "0316-i18n"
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

`unionPattern` (`packages/i18n/lib/interpolate/ruby.ts:19-36`) joins each pattern's `source` and compiles the result with only the `g` flag, so a pattern's own flags are dropped. It also keys `INTERPOLATION_PATTERNS_CACHE` on that joined source, so two lists that differ only in flags share one entry.

Ruby's cache is `Regexp.union(patterns)` keyed on the patterns array (`vendor/i18n/v1.14.8/lib/i18n/interpolate/ruby.rb:15-17`, `INTERPOLATION_PATTERNS_CACHE`), and `Regexp.union` keeps each pattern's options: `Regexp.union(/%%/, /\{\{(NAME)\}\}/i)` is `/(?-mix:%%)|(?i-mx:\{\{(NAME)\}\})/`, which matches `"{{name}}"`.

With `I18n.config.interpolationPatterns = [/%%/, /\{\{(NAME)\}\}/i]`, trails leaves `"{{name}}"` as it is and Ruby replaces it.

Found in review of trails#11725. The bug was there before that PR.

## Acceptance criteria

- [ ] A configured pattern keeps its own `i`, `m` and `s` flags when the list mixes flags, as `Regexp.union` does
- [ ] Two lists that differ only in flags do not share a cache entry
- [ ] A `.trails` test covers both, and fails on the current code
- [ ] A pattern with the `u` or `v` flag either works or has its limit recorded at the call site
