---
title: "assertEqual's deprecation warning calls ruby-compat's Kernel#warn"
status: draft
updated: 2026-12-07
rfc: "0299-activesupport"
cluster: null
packages: ["activesupport"]
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Surfaced by trails#7998. `assertEqual` in `packages/activesupport/lib/testing/assertions.ts` writes Minitest's
`warn "DEPRECATED: Use assert_nil if expecting nil…", uplevel: _caller_uplevel`
(`vendor/minitest/v6.0.6/lib/minitest/assertions.rb` `assert_equal`) with its own `stderr.write`. That drops
`uplevel:`, which prefixes `path:line: warning:`.

ruby-compat now exports `Kernel#warn` as `warn`, with `uplevel` (`packages/ruby-compat/lib/kernel-warn.ts:31`), so
only this call site is left. (The slug names the export, which is done.)

## Acceptance criteria

- [ ] `assertEqual` (`packages/activesupport/lib/testing/assertions.ts`) calls ruby-compat's `warn` in place of `stderr.write("DEPRECATED: …")`.
- [ ] `uplevel:` is honoured or its omission is receipted at the call site.
