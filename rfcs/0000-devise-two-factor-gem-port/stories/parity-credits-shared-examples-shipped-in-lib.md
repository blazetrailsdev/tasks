---
title: "parity: credit RSpec shared examples that a gem ships in lib/"
status: draft
updated: 2026-12-23
rfc: "0000-devise-two-factor-gem-port"
cluster: two-factor-framework
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

Part of the smallest useful slice (RFC § Rollout). RFC § Design 10. Of
devise-two-factor's 28 examples, 25 are in
`vendor/devise-two-factor/v6.4.1/lib/devise_two_factor/spec_helpers/*_shared_examples.rb`.
`parity:test` already follows `it_behaves_like` to a shared body
(`packages/parity/lib/test-compare/extract-ruby-tests.rb`, `define_shared_example` and
`materialize_shared_example`), but it scans only files that match its test globs under
`testPath` and `extraTestPaths`, such as `*_spec.rb`. Without this change, `parity:test`
would not see those 25.

RFC 0407's `flipper-shared-adapter-tests` has the same need: flipper ships
`lib/flipper/spec/shared_adapter_specs.rb`. If that story has landed a fix, close
this one as a duplicate.

## Acceptance criteria

- [ ] A source can name files or folders of shared examples outside its test globs.
- [ ] Those files only define shared examples. They are not counted as test files.
- [ ] An `it_behaves_like` in a spec credits the examples to that spec, under its own
      `describe`.
- [ ] A TS test file that calls an imported function which opens a `describe` is
      credited the same way.
- [ ] A parity unit test covers each point, and no other package's `parity:test`
      count changes.
