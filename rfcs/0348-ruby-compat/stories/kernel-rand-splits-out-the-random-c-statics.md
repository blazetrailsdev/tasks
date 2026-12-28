---
title: "kernel-rand splits out random.c's remaining statics"
status: draft
updated: 2026-12-28
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/ruby-compat/lib/kernel-rand.ts` ports `rand_range`
(`vendor/ruby/v3.3.11/random.c:1448`) and `random_real` (`random.c:1128`), but
writes these MRI statics inside them and not as functions of their own:

- `range_values` (`random.c:1362`), `float_value` and `domain_error`, in `randRange`
- `int_pair_to_real_inclusive` (`random.c:214`), in `randomReal`

trails#11973 inlined them to stay under the ruby-compat mark in
`packages/ruby-compat/parity/extra-surface-internal-mark.json`, which only
shrinks. Room comes from deleting private helpers that duplicate exported ones.

## Acceptance criteria

- [ ] Each static above is its own function under its Ruby name, called where MRI
      calls it.
- [ ] The `extra-surface-internal` mark for ruby-compat does not rise.
- [ ] The seeded draws in `packages/ruby-compat/test/kernel-rand.trails.test.ts`
      are unchanged.
