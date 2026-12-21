---
title: "activesupport: a delegated name backed by an own data property holding a lambda is read, not called"
status: draft
updated: 2026-12-21
rfc: "0299-activesupport"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

packages/activesupport/lib/delegation.ts `Delegation.generate`'s `send` calls a
function-valued result in two places: `sendOrRead` (a data property whose value is
a function is applied) and the respond*to_missing branch added in trails#11636 (the
value a `generateMethodMissing` Proxy layer returns is applied when it is a
function). Rails' generated `*.#{method}(#{definition})`(vendor/rails/v8.1.4.1/activesupport/lib/active_support/delegation.rb:136) calls a
_method_; a lambda held by an`attr_reader`comes back uncalled. So in trails, a
delegate target with`callback = () => "x"`as a class field (or reached through`generateMethodMissing`) returns `"x"` where Ruby returns the lambda.

Converged shape: decide call-vs-read from where the name is defined, not from the
value's type. A prototype method (a `value` descriptor on a prototype) is called;
an own data property is read and returned as-is, as an `attr_reader` would. The
Proxy layer in `generateMethodMissing` must report which one it forwarded (a
`getOwnPropertyDescriptor` trap mirroring the target's), so the method_missing
branch goes through `sendOrRead` instead of applying the value itself.

## Acceptance criteria

- [ ] `generate(Mid.prototype, ["callback"], { to: "real" })` with `callback` an own data property holding a lambda returns the lambda uncalled
- [ ] The same through a `generateMethodMissing` target returns the lambda uncalled, and a prototype method on that target is still called
- [ ] The method_missing branch in `send` goes through `sendOrRead`; delegation.test.ts and delegation.trails.test.ts pass
