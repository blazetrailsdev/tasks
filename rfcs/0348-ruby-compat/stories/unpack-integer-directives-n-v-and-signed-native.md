---
title: "unpack answers the n, V and signed/native integer directives"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: unported directives with no caller"
---

## Context

`unpack` in `packages/ruby-compat/lib/array.ts` (`packUnpackInternal`, the
integer arm that tests `type === "C" || "l" || "L" || "q" || "Q" || "S" ||
"N" || "v"`) answers only those integer directives. trails#11021 added `N`
for web-push's encryption spec. MRI's `pack_unpack_internal` also reads
`n` (16-bit network order, `vendor/ruby/v3.3.11/pack.c:1243-1247`), `V`
(32-bit VAX order, `:1261-1265`), and the signed and native-size directives
`c`, `s`, `i`, `I`, `j`, `J` in the same `unpack_integer` arm. Each raises
`ArgumentError` "unknown unpack directive" in trails today, while `pack`
already writes several of them.

## Acceptance criteria

- `unpack` / `unpack1` answer `n`, `V`, `c`, `s`, `i`, `I`, `j`, `J` with the
  `signed_p`, `integer_size` and `bigendian_p` MRI sets for each directive in
  `pack.c`'s `pack_unpack_internal`.
- An explicit `<` / `>` after `n`, `N`, `v`, `V` keeps raising `ArgumentError`
  "allowed only after types sSiIlLqQjJ" (`pack.c:1016-1018`).
- `packages/ruby-compat/test/array.trails.test.ts` pins each directive with
  values read from Ruby 3.3.11.
