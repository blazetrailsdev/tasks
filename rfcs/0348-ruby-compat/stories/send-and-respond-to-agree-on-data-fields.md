---
title: "send and respond_to? agree on a class's static data field and an undefined field"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: consistency nicety, no failing caller"
---

## Context

After trails#11110, `rbMethodEntry` (`packages/ruby-compat/lib/object.ts`) is the one lookup `send` and `respond_to?` share, but it keeps one asymmetry from before: for a class's static data field and for an `undefined` data property it answers a reader that `sendInternal` calls, while `methodBoundp` reports it unbound (`_dataReaders`). So `rbFSend(Klass, "staticField")` answers the value and `rbObjRespondTo(Klass, "staticField")` is false. In MRI `respond_to?` and `send` read the same `rb_method_entry` (`vendor/ruby/v3.3.11/vm_method.c:1229`, `:2864`; `vm_eval.c:1330`), so they cannot disagree.

Held in place by `object.trails.test.ts` ("sends a method Module#undef_method removed to method_missing, and an undefined property as a value") and the class-receiver respond_to? tests.

## Acceptance criteria

- `_dataReaders` is deleted: a class static data field and an `undefined` field are either an entry for both `send` and `respond_to?`, or for neither, and the call sites that relied on the split are converged.
- The tests above are updated only where the Ruby behaviour (`attr_reader` / class-level ivar, `vm_method.c:2864`) says the old assertion was wrong, with that citation.
