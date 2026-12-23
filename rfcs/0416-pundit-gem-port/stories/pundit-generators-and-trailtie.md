---
title: "Port Pundit's generators and trailtie"
status: in-progress
updated: 2026-12-23
rfc: "0416-pundit-gem-port"
cluster: pundit-app
packages: ["pundit"]
deps: ["pundit-authorization", "pundit-rspec-matchers"]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11770
claim: "2026-12-23T20:17:23Z"
assignee: "pundit-generators-and-trailtie"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 10. Upstream files, in `vendor/pundit/v2.5.2/`:

- `lib/generators/pundit/install/`, `lib/generators/pundit/policy/`,
  `lib/generators/test_unit/` and `lib/generators/rspec/`, with their templates and
  `USAGE` files
- `lib/pundit/railtie.rb` (15 code lines)
- `spec/generators_spec.rb` (34 code lines, 2 examples)

Precedent: `packages/responders/lib/generators` and
`packages/trailties/lib/generators/test-unit/job`.

## Acceptance criteria

- [ ] All four generators are ported, found by `trails generate`, and write kebab-case
      file names (`app/policies/post-policy.ts`), namespaces included.
- [ ] Both examples pass under their upstream names.
- [ ] The generated `ApplicationPolicy` refuses everything. Its predicates are
      `async`, `isNew` calls `isCreate`, and `isEdit` calls `isUpdate`.
- [ ] The generated `Scope` says that `resolve()` must not be `async`, and why.
- [ ] A generated policy with its own `Scope` type-checks in a new app.
- [ ] The generated test runs in a new app. The generated spec runs too, or
      the generator says which `include` pattern Vitest needs.
- [ ] `trails stats` lists "Policies" and "Policy tests" when the directories exist.
