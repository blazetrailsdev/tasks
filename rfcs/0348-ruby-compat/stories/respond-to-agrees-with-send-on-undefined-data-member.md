---
title: "rbObjRespondTo agrees with rbFSend on an own undefined data member"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: consistency nicety, no failing caller"
---

## Context

After trails#11133, a class holding an own `x: undefined` data member on its prototype answers `rbFSend(k, "x")` as a reader (`rbMethodEntry`, `packages/ruby-compat/lib/object.ts:~960-980`), but `rbObjRespondTo(k, "x")` answers `false`. MRI's `respond_to?` and `send` consult the same method entry (`basic_obj_respond_to`, `vendor/ruby/v3.3.11/vm_method.c:2864-2879`; `method_boundp` `:1788-1818`), so a name `send` dispatches is one `respond_to?` answers. Seen while writing the test in `packages/ruby-compat/test/undef-method.trails.test.ts` ("keeps an unrelated own undefined data member a reader"), whose `respond_to` assertion was dropped.

## Acceptance criteria

- [ ] `rbObjRespondTo` and `rbFSend` agree on an own `undefined` data member that is not in `UNDEF_METHOD_NAMES` / `UNDEF_METHOD_TABLES` (either both see a reader or neither does), decided from how `rbMethodEntry` models a data member.
- [ ] The trails test above asserts `rbObjRespondTo(k, "x")` matching `rbFSend`.
