---
title: "Symbol#inspect leaves U+0085 unquoted as MRI does"
status: done
updated: 2026-12-04
rfc: "0274-ruby-compat-differential-fuzzing"
cluster: divergences
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: trails#11092
claim: "2026-12-04T14:46:28Z"
assignee: "compat-fuzz-specs-stdlib-helpers"
blocked-by: null
closed-reason: null
---

## Context

compat-fuzz `string-to-sym` at the date seed 20261204
(`pnpm compat:fuzz run string-to-sym --seed 20261204 --count 2000 --iterations 0`)
reports an `inspect` mismatch for a Symbol whose name holds U+0085 (NEL):
ts `:"ݐⶇN\u0085嘯ጭ"`, MRI `:ݐⶇN嘯ጭ` (with the raw NEL). MRI's
`rb_sym_proc`-free `sym_inspect` (`vendor/ruby/v3.3.11/string.c`,
`rb_str_symname_p` / `sym_printable`) treats U+0085 as printable in a symbol
name, and ruby-compat quotes and escapes it.

## Acceptance criteria

- [ ] Symbol inspect follows MRI's `rb_str_symname_p` for U+0085.
- [ ] The case is pinned in `packages/ruby-compat/test/compat-fuzz-regressions.trails.test.ts`.
