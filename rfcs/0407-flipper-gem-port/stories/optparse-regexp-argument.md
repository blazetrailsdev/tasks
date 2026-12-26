---
title: "ruby-compat: OptionParser#on takes a Regexp argument"
status: in-progress
updated: 2026-12-26
rfc: "0407-flipper-gem-port"
cluster: flipper-setup
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11900
claim: "2026-12-26T20:18:55Z"
assignee: "optparse-regexp-argument"
blocked-by: null
closed-reason: null
---

## Context

`OptionParser#on` (`packages/ruby-compat/lib/optparse.ts`, `_makeSwitch`) does not take a
Regexp argument. MRI's `make_switch` takes any non-String that responds to `match` as the
pattern (`vendor/ruby/v3.3.11/lib/optparse.rb:1424-1433`), with `SPLAT_PROC` as its converter, and `Switch#parse_arg` already honours a pattern
(`optparse.rb:556-574`, ported in trails#11758).

## Acceptance criteria

- `on` takes a Regexp, alone and together with an accepted class, as `make_switch` does.
- `test_conv` (`vendor/ruby/v3.3.11/test/optparse/test_placearg.rb`) and `test_pattern` (`test_reqarg.rb`) are ported by name in `packages/ruby-compat/test/optparse.test.ts`.
