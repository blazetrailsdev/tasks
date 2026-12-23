---
title: "ruby-compat: OptionParser#order, #permute, #search and typed arguments"
status: in-progress
updated: 2026-12-23
rfc: "0407-flipper-gem-port"
cluster: flipper-setup
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11758
claim: "2026-12-23T14:04:42Z"
assignee: "chat-seed-fewer-calls-per-message"
blocked-by: null
closed-reason: null
---

## Context

`Flipper::CLI` subclasses `OptionParser` and calls `order(argv)` to stop at
the subcommand, `permute(argv)` inside each one, `search(:long, name)` to see
whether an option takes a value, and `on(..., Numeric, ...)`. trails'
`packages/ruby-compat/lib/optparse.ts` has `parse`, `on`, `on_tail` and
`separator` only (checked at `70fad88c0e`). Source:
`vendor/ruby/v3.3.11/lib/optparse.rb`.

## Acceptance criteria

- [ ] `order`, `order!`, `permute`, `permute!`, `search`, `help`, `version`,
      `ver` and `program_name` behave as MRI's do, `--` included.
- [ ] `Numeric` coerces an argument and raises `InvalidArgument` for a bad
      one; `Switch::RequiredArgument` is reachable for `is_a?`.
- [ ] Existing `OptionParser` callers in trails are unchanged.
- [ ] The matching tests in `vendor/ruby/v3.3.11/test/optparse/` ported by
      name.
