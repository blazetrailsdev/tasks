---
title: "Vitest matchers and test assertions"
status: in-progress
updated: 2026-12-29
rfc: "0461-aasm-gem-port"
cluster: aasm-tools
packages: ["aasm"]
deps: ["aasm-dsl-and-instance"]
deps-rfc: []
est-loc: 340
priority: null
pr: trails#12037
claim: "2026-12-29T21:44:42Z"
assignee: "aasm-test-helpers"
blocked-by: null
closed-reason: null
---

## Context

The gem's RSpec matchers become Vitest matchers in `@blazetrails/aasm/rspec`, and its Minitest
assertions become functions in `@blazetrails/aasm/minitest` (RFC § 8).

```ts
await expect(job).toAllowEvent("run", { with: ["fast"], on: "default" });
await expect(job).toTransitionFrom("sleeping", { to: "running", onEvent: "run" });
```

`minitest_spec.rb` adds `must_*` and `wont_*` methods to every object, which trails does not do.
Its tests call the matching assertion instead.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/aasm/v6.0.0/lib/aasm/`:

- `rspec.rb` (3 lines)
- `minitest.rb` (4 lines)

`vendor/aasm/v6.0.0/lib/aasm/rspec/`:

- `allow_event.rb` (21 lines)
- `allow_transition_to.rb` (21 lines)
- `have_state.rb` (18 lines)
- `transition_from.rb` (30 lines)

`vendor/aasm/v6.0.0/lib/aasm/minitest/`:

- `allow_event.rb` (12 lines)
- `allow_transition_to.rb` (12 lines)
- `have_state.rb` (12 lines)
- `transition_from.rb` (19 lines)

`vendor/aasm/v6.0.0/spec/unit/`:

- `rspec_matcher_spec.rb` (73 lines, 9 tests)

`vendor/aasm/v6.0.0/spec/models/`:

- `simple_example_with_guard_args.rb` (15 lines)

`vendor/aasm/v6.0.0/test/unit/`:

- `minitest_matcher_test.rb` (65 lines, 8 tests)

## Acceptance criteria

- [ ] `toAllowEvent`, `toAllowTransitionTo`, `toHaveState` and `toTransitionFrom` exist, with the options of upstream's chains and its failure messages.
- [ ] `vitest` is an optional peer dependency, and importing `@blazetrails/aasm` does not load it.
- [ ] The README says that `@blazetrails/vitest-matchers/state-machines-rspec` also defines `toHaveState` and `toTransitionFrom`, so a test file imports one or the other.
- [ ] Every test above is ported under its upstream name and passes.
