---
title: "respond_to? resolves a receiver's method entry through one lookup function"
status: done
updated: 2026-12-04
rfc: "0267-ruby-compat-dispatch-cost-and-structure-guards"
cluster: dispatch
packages: [ruby-compat]
deps:
  [
    rb-f-send-caches-accessor-readers,
    array-sends-read-the-array-method-table-first,
    instance-extend-does-not-clear-the-global-method-cache,
  ]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11096
claim: "2026-12-04T11:46:28Z"
assignee: "package-class-paths-seated-off-the-barrel"
blocked-by: null
closed-reason: null
---

## Context

`methodBoundp` (about 110 lines) and `sendInternal` (about 130 lines) in `packages/ruby-compat/lib/object.ts` each ask the same questions as a separate if-chain: temporal, String table, binary table, Proc, prototype chain, class seat, `CLASS_METHOD_TABLE`, `include?`, `each`, Hash verbs, Array table, Enumerable, `OBJECT_METHOD_TABLE`, reopened seat, `methodMissing`. MRI answers both from one lookup (`rb_method_entry`; `basic_obj_respond_to`, `vendor/ruby/v3.3.11/vm_method.c:2864`; `rb_f_send`, `vm_eval.c:1330`).

The two chains disagree. Six stories are instances of it. Two are still open, in `0348-ruby-compat`: `string-instance-answers-the-string-method-table` and `data-field-answers-reader-send-but-not-writer`. Four are done, in `0154-ruby-compat-surfaced-deviations`: `core-method-tables-answer-respond-to-and-send-alike`, `rb-f-send-dispatches-the-names-respond-to-binds-for-core-receivers`, `respond-to-to-str-on-string-primitive-has-no-callable` and `range-each-is-not-ported-so-respond-to-and-send-miss-it`.

This story writes the shared lookup and moves `respond_to?` onto it. `send-resolves-through-the-same-method-entry-lookup` moves `send`.

## Acceptance criteria

- [ ] One function maps a receiver and a name to its method entry, or to "undefined" / "absent" as `method_boundp` distinguishes them (`vm_method.c:1788-1818`): `rbObjClass(recv)`, then that class's table, then the prototype chain, in MRI's order.
- [ ] `methodBoundp` is that function, or calls it and holds no receiver-type ladder of its own.
- [ ] Every assertion in `object.trails.test.ts` and `include.test.ts` passes unchanged.
- [ ] The `rbObjRespondTo` rows of `scripts/bench/ruby-compat-dispatch.mts` do not regress; the figures are in the PR body.
- [ ] No name-guessing arm is added (CLAUDE.md § "A dispatch by name is spelled directly").

## Definition of done

Moving the ladder into another file without replacing it with a table lookup does not close this story.
