---
title: "rbObjRespondTo is slow on numbers, booleans and nil, so resolveValue and deepDup test types first"
status: draft
updated: 2026-12-29
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`rbObjRespondTo` (`packages/ruby-compat/lib/object.ts:2142`) is slow on a number, boolean or `null` receiver. `_chainEntry` (`object.ts:1217`) skips its prototype walk only for a string, and `rbMethodEntry` (`object.ts:1086`) has no cache for an immediate.

Two ports carry a type test Rails does not have, only to avoid that call (trails#12028):

- `resolveValue` (`packages/activemodel/lib/validations/resolve-value.ts`) tests `value !== null && typeof value !== "number" && typeof value !== "boolean"` before `respond_to?(:call)`. Rails is the bare `if value.respond_to?(:call)` (`vendor/rails/v8.1.4.1/activemodel/lib/active_model/validations/resolve_value.rb:6-22`). Measured alone on a loaded Linux machine: 758-1,359 ns without the test, 3-10 ns with it.
- `deepDup` (`packages/activesupport/lib/hash-utils.ts`) returns a number, string or boolean early. Rails is `duplicable? ? dup : self` (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/core_ext/object/deep_dup.rb:15-17`).

Tried in trails#12028 and dropped: adding `typeof obj === "number"` and `"boolean"` shortcuts beside the string one in `_chainEntry`. Numbers and booleans were about 1.4-1.8x faster, but strings went from about 80 ns to 110-150 ns in every alternating run. The cause was not established.

MRI: `rb_obj_respond_to` (`vendor/ruby/v3.3.11/vm_method.c:2934`), `vm_respond_to` (`vm_method.c:2882`).

## Acceptance criteria

- `rbObjRespondTo` on a number, boolean and `null` is fast enough that `resolveValue` no longer needs its type test, with before and after figures from alternating runs.
- A string receiver is no slower than before.
- `resolveValue`'s `else` arm is `if (rbObjRespondTo(value, "call"))`, as in Rails, and its `@perf` tag is gone.
- `deepDup`'s early return for numbers, strings and booleans is removed if the general path is then fast enough; otherwise the PR states the measured gap.
