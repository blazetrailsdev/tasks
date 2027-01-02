---
title: "Generated pundit policies build with declaration: true"
status: in-progress
updated: 2027-01-02
rfc: "0489-package-rfc-tail"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12212
claim: "2027-01-02T11:12:04Z"
assignee: "pagy-console-test-asserts-strict-module-lt"
blocked-by: null
closed-reason: null
---

## Context

A generated pundit app cannot build with `"declaration": true` in its `tsconfig.json`:
`app/policies/application-policy.ts(43,10): error TS4094: Property 'scope' of exported anonymous class type may not be private or protected` (also `user`, and both in each generated policy). trails#11988 restored `declaration` in the generated `tsconfig.json.tt` and had to drop it again for this.

- trails: `packages/pundit/lib/generators/pundit/install/templates/application_policy.ts.tt:24` writes `static Scope = class { protected readonly user ... }`, and `packages/pundit/lib/generators/pundit/policy/templates/policy.ts.tt:5` writes `static Scope = class extends ApplicationPolicy.Scope {`. Both are anonymous class expressions.
- Ruby: `vendor/pundit/v2.5.2/lib/generators/pundit/install/templates/application_policy.rb.tt:39-51` declares a named `class Scope` whose `attr_reader :user, :scope` is private, so the members stay non-public here.

Shapes the reviewer ran through tsc: `static Scope = class Scope {...}` still fails with TS4094. A `class Scope {...}` declaration plus `static Scope = Scope`, with the subclass's done the same way, passes.

## Acceptance criteria

- [ ] Both templates declare `Scope` as a named class assigned to the static, as Ruby's `class Scope` is, with `user` and `scope` still `protected`.
- [ ] `packages/pundit/test/app/generated-app.trails.test.ts` builds with `declaration: true` and still gets TS2445 on an outside read. It fails on the current templates.
- [ ] `"declaration": true` is restored in `packages/trailties/lib/generators/trails/app/templates/tsconfig.json.tt` if nothing else needs it dropped.
