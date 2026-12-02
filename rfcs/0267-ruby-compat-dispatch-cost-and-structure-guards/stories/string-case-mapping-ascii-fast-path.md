---
title: "String#upcase and #downcase take a fast path for ASCII with no options"
status: in-progress
updated: 2026-12-02
rfc: "0267-ruby-compat-dispatch-cost-and-structure-guards"
cluster: dispatch
packages: [ruby-compat]
deps: [ruby-compat-dispatch-bench-is-checked-in]
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11002
claim: "2026-12-02T03:56:40Z"
assignee: "class-of-and-equality-take-the-cheap-arm-first"
blocked-by: null
closed-reason: null
---

## Context

`upcase` (`packages/ruby-compat/lib/string/case-mapping.ts:95-99`) runs a `\p{Surrogate}` regex over the string and then `Array.from(str, upcaseChar).join("")` on every call. `downcase` (`:106-109`) maps per character the same way. Neither has an arm for the common call: ASCII input and no option argument.

Measured: `upcase("alpha", [])` 1,189 ns against `"alpha".toUpperCase()` 52 ns. Figures are best of 5 runs of 2–3M iterations against the built `packages/ruby-compat/dist`, Node 26.13, trails `b93373ccb0`, outside vitest; `scripts/bench/ruby-compat-dispatch.mts` reproduces them.

MRI: `rb_str_upcase`, `vendor/ruby/v3.3.11/string.c:7574`; `rb_str_downcase`, `:7676`.

## Acceptance criteria

- [ ] With no options and an all-ASCII receiver, `upcase` / `downcase` / `swapcase` / `capitalize` answer from the native string method.
- [ ] Every case `string` tests pin for non-ASCII input, `:ascii`, `:turkic`, `:fold` and an invalid surrogate is unchanged.
- [ ] `upcase("alpha", [])` measures under 100 ns; the figure is in the PR body.
