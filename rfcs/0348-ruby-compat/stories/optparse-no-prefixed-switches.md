---
title: "ruby-compat: OptionParser --no-x and --[no-]x switches"
status: draft
updated: 2026-12-23
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 140
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`OptionParser#on` in `packages/ruby-compat/lib/optparse.ts` (`_makeSwitch`, after trails#11758)
matches only `--name` and `-x`. MRI's `make_switch` also has arms for `--no-name`
(`vendor/ruby/v3.3.11/lib/optparse.rb:1451-1461`) and `--[no-]name` (`:1462-1474`), which
register the negated name in `nolong` and convert it through the `not_pattern` / `not_conv`
pair, using the `TrueClass` and `FalseClass` acceptors (`:2071`, `:2075`). `List#update`
(`:865-871`) takes that `nolong` list as its last argument; trails' takes none.

`on("--[no-]verbose")` therefore does not register `--verbose` and `--no-verbose` as it does in Ruby.

## Acceptance criteria

- `_makeSwitch` has the `--no-` and `--[no-]` arms at MRI's positions, and `List#update` takes `nlopts`.
- `TrueClass` and `FalseClass` are accepted as MRI's `accept` blocks do.
- A `--[no-]x` switch yields `true` for `--x` and `false` for `--no-x`, and `into:` stores it under `x`.
- The matching tests in `vendor/ruby/v3.3.11/test/optparse/` are ported by name.
