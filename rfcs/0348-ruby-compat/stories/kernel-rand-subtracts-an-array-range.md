---
title: "Kernel#rand answers nil for a Range of Arrays"
status: draft
updated: 2026-12-28
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 25
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`range_values` sends `-` to the Range's end
(`vendor/ruby/v3.3.11/random.c:1372` `rb_check_funcall_default`), and
`rand_range` (`random.c:1448`) answers `nil` when the difference is neither an
Integer nor a Float. `[2] - [1]` is `[2]`, so `rand([1]..[2])` is `nil` in ruby
3.3.11.

`packages/ruby-compat/lib/kernel-rand.ts` `randRange` sends `"minus"` through
`rbCheckFuncall(end, "minus", beg)`. A native Array answers no `minus`, so the
send reads as undefined, `randRange` answers `false`, and `kernelRand` raises
`TypeError: no implicit conversion of Range into Integer`.
`rand("a".."c")` raises that TypeError in both, since a String has no `-`.

Found in review of trails#11973. Flipper's `Random.call` rescues the error, so it
answers `null` either way.

## Acceptance criteria

- [ ] `kernelRand(new Range([1], [2]))` answers `null`, by sending `-` to an Array
      end as `range_values` does.
- [ ] `kernelRand(new Range("a", "c"))` still raises `TypeError`.
- [ ] A trails test pins both against ruby 3.3.11.
