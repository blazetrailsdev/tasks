---
title: "Array and Hash equality stops on a recursive container"
status: draft
updated: 2027-01-01
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`recursive_equal` guards `==` on a container that reaches itself with
`rb_exec_recursive_paired`: `range_eq` (`vendor/ruby/v3.3.11/range.c:183`, call at
`:190`, `if (recur) return Qtrue` at `:141`) and `rb_ary_equal`
(`vendor/ruby/v3.3.11/array.c:5120`, `recursive_equal` at `:5068`).

The ports have no such guard, so two distinct containers that each reach
themselves recurse until the stack overflows where Ruby answers true:

- `Range#equals` (`packages/ruby-compat/lib/range.ts`)
- the Array arm of `equalOrEql` (`packages/ruby-compat/lib/rb-equal.ts`)

`Struct#equals` and `Data#equals` already port it, with the file-local
`execRecursive` (`packages/ruby-compat/lib/struct.ts:178`). That helper is the one
to share. The Hash arm (`rbHashEqual`) needs the same check against
`hash_equal` (`vendor/ruby/v3.3.11/hash.c:3746`).

Found in review of trails#12168.

## Acceptance criteria

- `Range#equals`, and `==` and `eql?` on an Array and a Hash, run their walk
  through the shared `execRecursive`, and answer true for a pair already on the
  stack.
- A test compares two distinct self-containing Arrays, Hashes and Ranges, with the
  answer `ruby` 3.3 gives, and fails on the old code.
- The boot-graph marks do not rise.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

Ruby answers `true`; trails overflows the stack.

Left out of the RFC "Ruby values answer as MRI does", which puts native JS, speed and a smaller ruby-compat first. It adds work to every `==` on a container, for containers that hold themselves. Start it when a caller compares one, and benchmark `rbEqual` before and after.
