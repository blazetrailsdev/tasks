---
title: "respond_to? and send resolve a builtin receiver through one per-class method table"
status: draft
updated: 2026-12-01
rfc: "0000-ruby-compat-dispatch-cost-and-structure-guards"
cluster: dispatch
packages: [ruby-compat]
deps: [rb-f-send-caches-accessor-readers, array-sends-read-the-array-method-table-first]
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`methodBoundp` (about 110 lines) and `sendInternal` (about 130 lines) in `packages/ruby-compat/lib/object.ts` each ask the same questions as a separate if-chain: temporal, String table, binary table, Proc, prototype chain, class seat, `CLASS_METHOD_TABLE`, `include?`, `each`, Hash verbs, Array table, Enumerable, `OBJECT_METHOD_TABLE`, reopened seat, `methodMissing`. MRI answers both from one lookup (`rb_method_entry`; `basic_obj_respond_to`, `vendor/ruby/v3.3.11/vm_method.c:2864`; `rb_f_send`, `vm_eval.c:1330`).

The two chains disagree. Open stories in the ruby-compat deviations RFC that are instances of it: `core-method-tables-answer-respond-to-and-send-alike`, `rb-f-send-dispatches-the-names-respond-to-binds-for-core-receivers`, `string-instance-answers-the-string-method-table`, `data-field-answers-reader-send-but-not-writer`, `respond-to-to-str-on-string-primitive-has-no-callable`, `range-each-is-not-ported-so-respond-to-and-send-miss-it`.

## Acceptance criteria

- [ ] One function maps a receiver to its method entry for a name: `rbObjClass(recv)`, then that class's table, then the prototype chain, in MRI's order. `basicObjRespondTo` and `sendInternal` both call it and hold no receiver-type ladder of their own.
- [ ] Every assertion in `object.trails.test.ts` and `include.test.ts` passes unchanged.
- [ ] For each of the six stories above, the PR body states whether the unified lookup converges it, with the test that shows it; a converged story is closed against this PR.
- [ ] No name-guessing arm is added (CLAUDE.md § "A dispatch by name is spelled directly").
- [ ] The dispatch rows of the bench in this RFC's README do not regress.

## Definition of done

Moving the two ladders into one file without sharing the lookup does not close this story.

## Notes

Likely two PRs: the lookup with `basicObjRespondTo` on it, then `sendInternal`. Land `rb-f-send-caches-accessor-readers` and `array-sends-read-the-array-method-table-first` first so the fast paths are settled.
