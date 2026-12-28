---
title: "Array#join recurses into nested elements and JS join does not: list the real instances, then converge them"
status: draft
updated: 2026-09-08
rfc: "0082-ruby-ts-idiom-conversion-classes"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Ruby's `Array#join(sep)` **recurses into a nested element with the same
separator**. JS's `Array.prototype.join` does not: it falls back to the
element's `toString()`, which is a comma-joined string. Verified against MRI:

```sh
ruby -e 'p [["a","b"], "c"].join("-")'            # "a-b-c"
ruby -e 'p [["a",["b","c"]]].join("-")'           # "a-b-c"
node -e 'console.log([["a","b"],"c"].join("-"))'  # a,b-c
```

So `ary.join(sep)` ports as `ary.flat(Infinity).join(sep)`, not as
`ary.join(sep)`, wherever an element can itself be an array. The two spellings
are identical for a flat array, which is why the divergence is silent — it only
appears on the nested input, and it corrupts the separator rather than raising.

Found in `ActionView::Digestor#dependency_digest`
(`vendor/rails/v8.1.4.1/actionview/lib/action_view/digestor.rb:97-107`), fixed in PR 7628. `Digestor.digest` pushes each element of `dependencies` into an
`Injected` node **unflattened** (`digestor.rb:31-33`) and `Injected#digest`
returns `name` itself (`digestor.rb:125-127`), so a nested dependency reached
the join and two distinct dependency sets could collide on the comma spelling.
`packages/actionview/test/template/digestor.trails.test.ts` pins it.

This is a general Ruby→TS conversion class, not an actionview fact: any ported
body doing `something.join(sep)` over a collection whose elements are not
provably scalars has the same latent bug.

## Acceptance criteria

- [ ] First, the list: every `.join(` in the `lib/` of actionview, actionpack, activerecord, activesupport and
      activemodel whose receiver can hold an array element, judged from the Ruby body (its receiver is built
      from `map` / `collect` over values that may be arrays, or comes from the caller). The list goes in the PR
      body. If it needs more than one PR, the rest is filed as one story per package with its instances named.
- [ ] Each listed instance converges to `.flat(Infinity).join(sep)` or ruby-compat's `join`; each
      provably-scalar receiver is left alone (no blanket rewrite — `flat` on a
      hot path that cannot nest is noise).
- [ ] Each instance the sweep converges has a test on the nested input.

## Re-checked 2026-12-27

Checked on trails main at dfe898c189. The rule is written down: CLAUDE.md's Array / String / Enumerable table keeps the ruby-compat helper where an element of `a.join(sep)` is a nested Array. `digestor.trails.test.ts` pins the first instance. Only the sweep is left: about 420 `.join(` calls in actionview, actionpack, activerecord, activesupport and activemodel `lib/`.
