---
title: "Kernel#pp prints each argument and answers them"
status: draft
updated: 2026-12-30
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/ruby-compat/lib/pp.ts` ports `PP.pp`, which prints one object and answers the output. `Kernel#pp`
(`vendor/ruby/v3.3.11/lib/pp.rb:644`) is not ported: it prints each argument, and answers `nil`, the one
argument, or all of them, so `pp(x)` can wrap an expression. `packages/app-parity/lib/gem-not-needed.json` tells the owner of an app that this is missing. Found while writing that row in trails#12080.

## Acceptance criteria

- [ ] `pp(*objs)` is ported: `objs.each { |obj| PP.pp(obj) }`, then `objs.size <= 1 ? objs.first : objs`. Where
      `PP.pp` answers a promise, it answers a promise of the same value.
- [ ] The `pp` row of `gem-not-needed.json` no longer names it.
