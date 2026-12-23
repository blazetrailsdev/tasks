---
title: "Port Pundit::Context and the Pundit module methods"
status: in-progress
updated: 2026-12-23
rfc: "0416-pundit-gem-port"
cluster: pundit-core
packages: ["pundit"]
deps: ["pundit-policy-finder"]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11770
claim: "2026-12-23T20:17:21Z"
assignee: "pundit-context-and-entry"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 2, 3, 4, 7 and 8. Upstream files, in `vendor/pundit/v2.5.2/`:

- `lib/pundit/context.rb` (64 code lines)
- `lib/pundit.rb` (46 code lines), with the deprecated `include Pundit`
- `spec/pundit_spec.rb` (386 code lines, 73 examples)
- `spec/support/lib/custom_cache.rb`

`include(klass, Pundit)` must copy none of the module methods onto the class. A class
module with statics does that (`docs/porting/modules.md`).

## Acceptance criteria

- [ ] `authorize`, `policy`, `policyBang`, `policyScope` and `policyScopeBang` are
      ported on both `Context` and `Pundit`. All 73 examples pass under their
      upstream names.
- [ ] `authorize` awaits the predicate. Tests cover `false`, `null` and
      `undefined`, each returned directly and through a promise (refused), and
      `0` and `""` (allowed, as in Ruby).
- [ ] A rejected predicate rejects `authorize`, and an undefined one raises
      `NoMethodError`.
- [ ] `policyScope` is not `async`, and `authorize(relation)` resolves to a relation.
      A test asserts that neither runs a query.
- [ ] `InvalidConstructorError` follows RFC § Design 7, with a test for each rule and
      for all three limits.
- [ ] Policies are built with `rbClassNewInstance`, so a stubbed `new` is called.
- [ ] `include(klass, Pundit)` warns with upstream's text and includes
      `Authorization`. That module is a stub until `pundit-authorization` fills it.
