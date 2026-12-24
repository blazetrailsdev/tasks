---
title: "dalli: port strict-warnings tests over a ruby-compat Warning hook"
status: in-progress
updated: 2026-12-24
rfc: "0398-dalli-parity-100"
cluster: dalli-tests
packages: ["dalli"]
deps: []
deps-rfc: []
est-loc: 230
priority: null
pr: trails#11822
claim: "2026-12-24T21:14:31Z"
assignee: "dalli-port-pipelined-delete-and-bulk-operation-tests"
blocked-by: null
closed-reason: null
---

## Context

Split out of `dalli-port-client-options-and-strict-warnings-tests` for the PR size ceiling. That PR ported `test_client_options.rb`; these 16 examples of `vendor/dalli/v5.5.0/test/test_strict_warnings.rb` remain:

- ignores an interpreter warning originating in a gem
- raises for an interpreter warning originating in lib/
- raises for an interpreter warning originating in test/
- raises for a Kernel#warn call from Dalli code
- skips RubyGems Kernel#warn shim frames
- skips interpreter-internal frames
- skips frames from the hook itself
- does not skip ordinary caller frames
- attributes through a shim frame to the real caller
- passes through intentional deprecation warnings
- recognizes a relative path under test/ as ours
- recognizes a relative path under lib/ as ours
- recognizes an absolute path under lib/ as ours
- does not claim a relative path outside the repository
- does not claim a gem path
- does not treat a path merely containing the repo name as ours

They test `vendor/dalli/v5.5.0/test/support/strict_warnings.rb`, which prepends `StrictWarnings` to `Warning.singleton_class`. All 16 are portable, none needs a skip. What is missing is the hook: `warn` in `packages/ruby-compat/lib/kernel-warn.ts:31` writes to `stderr` itself, where MRI's `rb_warn_m` sends the string through `Warning.warn` (`vendor/ruby/v3.3.11/error.c:319` `rb_warning_warn`, `:265` `rb_warning_s_warn`).

The approach, already run green (16 of 16):

- ruby-compat gains a `Warning` object whose `warn(str, { category })` does the disabled-category check and the `stderr.write`, and `warn` calls it.
- `packages/dalli/test/support/strict-warnings.ts` ports `StrictWarnings` and installs it with `prepend({ prototype: Warning }, StrictWarnings)`, reaching the original with `rbCallSuper`. ruby-compat's own frames count as warning machinery, as `<internal:warning>` does in Ruby.
- `packages/dalli/test/helper.ts` imports it, as `test/helper.rb:3` does.
- The shim-frame example runs its shim through `node:vm` with the shim's path as `filename`, so the stack carries that path.

## Acceptance criteria

- [ ] `Kernel#warn` in ruby-compat dispatches through a `Warning.warn` that a module can be prepended to.
- [ ] Each listed test is ported and running.
- [ ] `pnpm parity:test --package dalli --missing` no longer lists any of them.
