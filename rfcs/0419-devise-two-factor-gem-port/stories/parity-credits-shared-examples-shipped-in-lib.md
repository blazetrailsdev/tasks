---
title: "parity: credit RSpec shared examples that a gem ships in lib/"
status: in-progress
updated: 2026-12-25
rfc: "0419-devise-two-factor-gem-port"
cluster: two-factor-framework
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 180
priority: null
pr: trails#11831
claim: "2026-12-25T00:32:46Z"
assignee: "parity-credits-shared-examples-shipped-in-lib"
blocked-by: null
---

## Context

Part of the smallest useful slice (RFC § Rollout). RFC § Design 10. Of
devise-two-factor's 29 examples, 26 are in
`vendor/devise-two-factor/v6.4.1/lib/devise_two_factor/spec_helpers/*_shared_examples.rb`,
and `parity:test` credits none of them to the specs that use them. Three things in
`packages/parity/lib/test-compare/extract-ruby-tests.rb` stand in the way:

- **Files.** It reads only files that match its test globs, such as `*_spec.rb`, under
  `testPath` and `extraTestPaths`.
- **The receiver.** It knows `shared_examples` and `shared_examples_for` only when they
  are called bare (`:393`). Upstream writes `RSpec.shared_examples '...'`, so nothing is
  registered and the examples count where they are defined.
- **Order.** A definition must be read before its caller. Only paths containing
  `/shared/` go first.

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
- [ ] `RSpec.shared_examples` and `RSpec.shared_examples_for` register like the bare
      forms.
- [ ] Definition files are read before the specs that use them, whatever their folder.
- [ ] Run over the real gem, the authenticatable spec is credited with 17 examples and the
      backupable spec with 12, and `spec_helpers/` with none.
- [ ] A parity unit test covers each point.
- [ ] Every package's `parity:test` count is compared before and after. Other vendored
      gems use the receiver form (hashie and rack-protection among them), so some counts
      may change. The PR body lists each change and why the new count is right.
