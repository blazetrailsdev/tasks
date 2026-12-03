---
title: "rbObjClone's plain-data path wins back the CPU it lost when the descriptors went"
status: done
updated: 2026-12-03
rfc: "0271-request-path-performance-second-profile"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11060
claim: "2026-12-03T18:16:54Z"
assignee: "callbacks-catch-frame-per-run-callbacks-measurement"
blocked-by: null
closed-reason: null
---

## Context

trails#11051 removed the per-key property descriptor from `_plainDataClone`
(`packages/ruby-compat/lib/include.ts`, the fast path of MRI's `rb_obj_clone`
at `vendor/ruby/v3.3.11/object.c:536`). Allocation fell 2900 → 1782 B per call
on a 40-field instance. Time per call rose from 13.2–17.0 µs to
15.5–18.2 µs, because each key now makes two `__lookup*__` calls on the object
plus one `__lookupSetter__` on the prototype.

The prototype setter lookup cannot be remembered per prototype: ActiveModel
defines and undefines attribute methods at run time
(`packages/activemodel/lib/attribute-methods.ts:264`, `:329`).

## Acceptance criteria

- [ ] Find an own-accessor check that is cheaper than two `__lookup*__` calls
      and still reads no descriptor, or show that none exists.
- [ ] Benchmark `rbObjClone` on a 40-field instance against main, recording
      both bytes per call and time per call. Time per call is no worse than
      before trails#11051, with bytes no higher than 1782 B per call.
- [ ] If no such check exists, close the story `FALSIFIED:` with the
      measurements.
