---
title: "Readiness knows the methods of RSpec"
status: in-progress
updated: 2027-01-01
rfc: "0478-app-parity-on-large-apps"
cluster: readiness
packages: ["app-parity"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12186
claim: "2027-01-01T21:59:04Z"
assignee: "aasm-callbacks-are-not-model-macros"
blocked-by: null
closed-reason: null
---

## Context

In an app tested with RSpec, the `tests` line of `--readiness` is mostly the words of RSpec:
`expect`, `let`, `eq`, `receive`, `create` and `described_class` are unknown methods, and
`expect(x).to` is an unresolved receiver. They hide the calls worth reading, and make up most
of the size of `--readiness --json`. `gem-not-needed.json` maps `rspec-*` to Vitest, so none
of them is a question for the porter.

## Acceptance criteria

- [ ] In a file of an app with `rspec-core` in its `Gemfile.lock`, the methods of RSpec's core,
      expectations and mocks, and the matchers of rspec-rails, are calls to a covered gem, as
      are `to`, `not_to` and `and_return` on what they return.
- [ ] A name that the file defines with `let`, `let!`, `subject` or `def` is known in it.
- [ ] `create`, `build` and `build_stubbed` are calls to `factory_bot` when the app has it.
- [ ] A Rails call in a spec, such as `get` or `assert_difference`, is still one to Rails.
