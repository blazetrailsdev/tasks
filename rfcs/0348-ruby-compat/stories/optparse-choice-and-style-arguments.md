---
title: "optparse-choice-and-style-arguments"
status: draft
updated: 2026-12-26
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

`OptionParser#on` in `packages/ruby-compat/lib/optparse.ts` (`_makeSwitch`, as of trails#11900) ports
the class, Regexp, block, `--name`, `-x` and `=` arms of MRI's `make_switch`. Three arms of
`vendor/ruby/v3.3.11/lib/optparse.rb` are missing:

- `when Array, Hash` (`:1437-1445`): the choices become a `CompletingHash` (`:982-995`), used as the
  switch's pattern, so an argument is completed against them.
- `when *ArgumentStyle.keys` (`:1449-1450`): `:NONE`, `:REQUIRED`, `:OPTIONAL` and the other
  `ArgumentStyle` keys (`:1009-1013`) set the switch's style.
- `/^-(\[\^?\]?(?:[^\\\]]|\\.)*\])(.+)?/` (`:1485-1495`): `-[a-z]` registers a Regexp short option,
  with the `has_arg` rule after the loop (`:1515-1517`).

`on("--type TYPE", ["text", "binary"])` therefore cannot be written, and `on("-[0-9]")` registers
the short option `[`. The `--no-x` and `--[no-]x` arms are the story `optparse-no-prefixed-switches`.

## Acceptance criteria

- `_makeSwitch` has the three arms at MRI's positions, with `CompletingHash` and `AmbiguousArgument`.
- `Switch#parse_arg` accepts a pattern whose `match` returns a String or a non-String first value (`:556-574`).
- `test_cclass.rb` and the matching tests in `vendor/ruby/v3.3.11/test/optparse/` are ported by name.
