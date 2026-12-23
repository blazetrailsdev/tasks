---
title: "Port Pundit's RSpec matcher and permissions DSL to Vitest"
status: in-progress
updated: 2026-12-23
rfc: "0416-pundit-gem-port"
cluster: pundit-app
packages: ["pundit"]
deps: ["pundit-context-and-entry"]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11770
claim: "2026-12-23T20:17:34Z"
assignee: "pundit-rspec-matchers"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 9. Upstream files, in `vendor/pundit/v2.5.2/`:

- `lib/pundit/rspec.rb` (101 code lines)
- `spec/rspec_dsl_spec.rb` (67 code lines, 7 examples)
- `spec/policies/post_policy_spec.rb` (38 code lines, 5 examples)

Precedent for a gem's RSpec matchers on Vitest:
`packages/vitest-matchers/lib/i18n-spec`. Vitest has no suite metadata option, and
`this.task` is undefined inside a matcher.
What works, checked on Vitest 3.2.4: a `beforeEach` in the `permissions` block stores
the list under `ctx.expect.getState().currentTestName`, and the matcher reads
`this.currentTestName` before its first `await`. The innermost `beforeEach` runs last,
so the innermost list wins.

## Acceptance criteria

- [ ] `@blazetrails/pundit/rspec` exports `permissions`, the `permit` matcher object,
      `Matchers.description` and its writer, and `PolicyExampleGroup`. Importing it
      registers `toPermit`.
- [ ] `permissions` calls `describe(description, metadata, block)` on its host. The
      first two DSL examples assert those arguments on a fake host, with
      `{ permissions, caller }` and with `focus: true` added.
- [ ] All 12 examples pass under their upstream names, message text included.
- [ ] `.not.toPermit` fails when any one of the permissions is granted.
- [ ] Both forms await async predicates.
- [ ] Nested `permissions` blocks use the innermost list, and concurrent tests do not
      see each other's.
- [ ] A trailing `":focus"` focuses the block.
