---
title: "Port Pundit::PolicyFinder and the spec models and policies"
status: in-progress
updated: 2026-12-23
rfc: "0416-pundit-gem-port"
cluster: pundit-core
packages: ["pundit"]
deps: ["pundit-package-setup", "static-nested-classes-take-their-owners-path"]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11770
claim: "2026-12-23T20:17:31Z"
assignee: "pundit-policy-finder"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 2 and 6. Upstream files, in `vendor/pundit/v2.5.2/`:

- `lib/pundit/policy_finder.rb` (62 code lines)
- `spec/policy_finder_spec.rb` (146 code lines, 22 examples)
- `spec/support/models/**`, `spec/support/policies/**` and
  `spec/support/lib/instance_tracking.rb`, which the later stories use too

## Acceptance criteria

- [ ] `scope`, `policy`, `scopeBang`, `policyBang` and `paramKey` are ported, with
      `find` and `findClassName` branch for branch.
- [ ] All 22 examples pass under their upstream names.
- [ ] `":publication"` finds `PublicationPolicy`. A plain string `"publication"` is a
      Ruby String and looks for `StringPolicy`.
- [ ] `nil` finds `NilClassPolicy`.
- [ ] A model's `policyClass` may be a class, a class name or an anonymous class.
- [ ] A policy without its own `Scope` finds the inherited one.
- [ ] Looking up a relation's policy does not run its query.
