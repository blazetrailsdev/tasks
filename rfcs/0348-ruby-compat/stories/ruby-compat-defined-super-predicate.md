---
title: "ruby-compat-defined-super-predicate"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat", "responders"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: new surface"
---

## Context

Ruby's `defined?(super)` asks whether a `super` call would find a method,
without calling it. ruby-compat ports `super` as `rbCallSuper(receiver, method)`
(`packages/ruby-compat/lib/include.ts:1292`), which raises `NoMethodError` when
nothing is seated and `Kernel` has no method of that name, but it has no
predicate form. Without one, a port of a body like
`defined?(super) ? super : to_format` drops its else arm.

The first site is `Responders::FlashResponder#to_js`
(`vendor/responders/v3.2.1/lib/responders/flash_responder.rb:108-111`), ported
in `packages/responders/lib/flash-responder.ts` as `toJs`, which calls
`rbCallSuper(this, FlashResponder.toJs)` and carries
`@missingRailsCall to_format — CONVERGEABLE ruby-compat-defined-super-predicate`.

MRI answers `defined?(super)` through `vm_defined`'s `DEFINED_ZSUPER` arm
(`vendor/ruby/v3.3.11/vm_insnhelper.c:5143`), which searches the method entry the
same way `super` does.

## Acceptance criteria

- ruby-compat exports a predicate, for example `rbSuperDefinedP(receiver, method)`,
  that resolves the next method by the same seat walk `rbCallSuper` uses,
  including the `Kernel` fallback, and answers whether one exists without
  calling it. It carries an MRI citation.
- Tests in `packages/ruby-compat/test/include.test.ts` cover a seated super, an
  unseated one, and the `Kernel` fallback.
- `FlashResponder.toJs` ports both arms
  (`rbSuperDefinedP(...) ? rbCallSuper(...) : this.toFormat()`), and its
  `@missingRailsCall` receipt is removed.
