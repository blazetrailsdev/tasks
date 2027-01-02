---
title: "scaffold-writes-aasm-blocks-outside-models"
status: in-progress
updated: 2027-01-02
rfc: "0478-app-parity-on-large-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12194
claim: "2027-01-02T00:11:36Z"
assignee: "readiness-knows-what-gems-include-in-rails-classes"
blocked-by: null
closed-reason: null
---

## Context

`scaffold` writes the `aasm` block of a model, but drops the block of any other class without a `TODO`.
For `class Plain; include AASM; aasm { state :a, initial: true }; end` in `lib/`, it writes
`include(this, AASM)` and nothing else.

`AppVisitor#visit_call_node` in `packages/app-parity/lib/extract-ruby-app.rb` records the row
(`StateMachine.opens?`) only for a file of the `models` level, and `classBody` in
`packages/app-parity/lib/scaffold.ts` writes the blocks of `info.models` only.

The aasm gem supports a plain class: `AASM.included` extends any base
(vendor/aasm/v6.0.0/lib/aasm/aasm.rb:8), and the port does too (`packages/aasm/README.md`, "Example").

## Acceptance criteria

- `scaffold` writes the `aasm` block of a class in `app/` or `lib/` outside the models, as it does a model's.
- The file type-checks with `trails-tsc`, with `include` from `@blazetrails/activesupport` or ruby-compat.
- No score changes, unless the PR also makes its states and events items of the class's level and says so.
