---
title: "rb-str-bytesize-counts-surrogate-carried-byte-as-one"
status: draft
updated: 2026-12-20
rfc: "0348-ruby-compat"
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

`rbStrBytesize` (`packages/ruby-compat/lib/string/byte-methods.ts:31-33`) measures a JS string with
`new TextEncoder().encode(str).length`. An invalid byte that `strNew` (`string/bytes.ts:71`) carries as a lone
surrogate is encoded by TextEncoder as U+FFFD (3 bytes), so `rbStrBytesize(strNew([0xc3, 0x28]))` is 4, not 2.
`b()` (`string/b.ts`) and `bytes()` already count it as one byte. Ruby: `rb_str_bytesize`
(`vendor/ruby/v3.3.11/string.c:2225`) returns the String's byte length.

## Acceptance criteria

- [ ] `rbStrBytesize` returns `b(str).length` for a string (TextEncoder fast path unless a lone surrogate is present, so no hot-path regression).
- [ ] A ruby-compat trails test asserts `rbStrBytesize(strNew([0xc3, 0x28])) === 2` and fails on the base.
