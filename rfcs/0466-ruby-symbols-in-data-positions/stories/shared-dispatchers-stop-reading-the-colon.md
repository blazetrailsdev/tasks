---
title: "ruby-compat's class test and to_s no longer read a colon as a Symbol"
status: in-progress
updated: 2026-12-28
rfc: "0466-ruby-symbols-in-data-positions"
cluster: close
packages: ["ruby-compat", "actioncable"]
deps:
  [
    "psych-tells-a-symbol-from-colon-text",
    "marshal-tells-a-symbol-from-colon-text",
    "active-job-arguments-tell-a-symbol-from-colon-text",
    "msgpack-tells-a-symbol-from-colon-text",
    "hash-key-conversion-keeps-a-leading-colon",
    "numeric-casts-read-colon-prefixed-input-as-a-symbol",
    "i18n-interpolation-keeps-a-leading-colon-in-data",
    "audit-remaining-colon-tests-for-request-data",
    "to-xml-types-only-a-real-symbol",
    "i18n-translation-values-tell-a-link-from-text",
    "url-arguments-read-colon-text-as-a-path",
    "gem-ports-tell-a-symbol-from-colon-text",
  ]
deps-rfc: []
est-loc: 550
priority: null
pr: trails#12000
claim: "2026-12-28T16:07:40Z"
assignee: "shared-dispatchers-stop-reading-the-colon"
blocked-by: null
closed-reason: null
---

## Context

After the sweeps, `rbObjIsKindOf(":x", rbCSymbol)` (`packages/ruby-compat/lib/include.ts:605-606`), the method
lookup (`object.ts:1132`) and `toS` (`object.ts:1724`) are the last shared functions that read a colon.
`rbObjIsKindOf(":)", rbCString)` is `false` today, so any `case ... when String` on data misses. Code-only
callers that rely on it must test `isSymbol` themselves, such as
`packages/actioncable/lib/channel/periodic-timers.ts:50`.

`rbInspect(":name")` keeps printing `:name`. It affects display only.

## Acceptance criteria

- [ ] `rbObjIsKindOf(":x", rbCString)` is true and `rbObjIsKindOf(":x", rbCSymbol)` is false.
- [ ] `toS` answers a string unchanged. Its callers (322 lines call a `toS(` in `lib`) are checked, and each that holds a code-only Symbol calls `symbolToS`.
- [ ] `symbol.ts`'s JSDoc says that `isSymbol` is for code-only positions.
- [ ] `toI(":5")` is `0` and `toF(":5")` is `0.0` (`packages/ruby-compat/lib/numeric.ts:177,202`). A JS symbol raises MRI's `NoMethodError`, and `numeric.ts:688` keeps MRI's coercion message for both.
