---
title: "send dispatches through the method-entry lookup respond_to? uses"
status: done
updated: 2026-12-04
rfc: "0267-ruby-compat-dispatch-cost-and-structure-guards"
cluster: dispatch
packages: [ruby-compat]
deps: [respond-to-resolves-through-one-method-entry-lookup]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11110
claim: "2026-12-04T18:20:01Z"
assignee: "package-class-paths-seated-off-the-barrel"
blocked-by: null
closed-reason: null
---

## Context

`methodBoundp` (about 110 lines) and `sendInternal` (about 130 lines) in `packages/ruby-compat/lib/object.ts` each ask the same questions as a separate if-chain: temporal, String table, binary table, Proc, prototype chain, class seat, `CLASS_METHOD_TABLE`, `include?`, `each`, Hash verbs, Array table, Enumerable, `OBJECT_METHOD_TABLE`, reopened seat, `methodMissing`. MRI answers both from one lookup (`rb_method_entry`; `basic_obj_respond_to`, `vendor/ruby/v3.3.11/vm_method.c:2864`; `rb_f_send`, `vm_eval.c:1330`).

The two chains disagree. Six stories are instances of it. Two are still open, in `0348-ruby-compat`: `string-instance-answers-the-string-method-table` and `data-field-answers-reader-send-but-not-writer`. Four are done, in `0154-ruby-compat-surfaced-deviations`: `core-method-tables-answer-respond-to-and-send-alike`, `rb-f-send-dispatches-the-names-respond-to-binds-for-core-receivers`, `respond-to-to-str-on-string-primitive-has-no-callable` and `range-each-is-not-ported-so-respond-to-and-send-miss-it`.

`respond-to-resolves-through-one-method-entry-lookup` adds the shared lookup. This story moves `sendInternal` onto it, so a name `respond_to?` answers is a name `send` reaches, by construction.

## Acceptance criteria

- [ ] `sendInternal` finds its target through the shared lookup and holds no receiver-type ladder of its own. The operator arms (`==`, `!=`, `+`, the four relops) stay where MRI has them, on the receiver's class.
- [ ] Every assertion in `object.trails.test.ts` and `include.test.ts` passes unchanged.
- [ ] For each of the six stories above, the PR body states whether the unified lookup converges it, with the test that shows it. A converged story is closed against this PR; one that is not keeps its own criteria.
- [ ] The `rbFSend` rows of `scripts/bench/ruby-compat-dispatch.mts` do not regress; the figures are in the PR body.
- [ ] No name-guessing arm is added (CLAUDE.md § "A dispatch by name is spelled directly").
