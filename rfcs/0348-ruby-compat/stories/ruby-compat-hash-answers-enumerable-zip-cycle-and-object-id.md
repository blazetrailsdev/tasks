---
title: "ruby-compat-hash-answers-enumerable-zip-cycle-and-object-id"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: new surface for parked specs"
---

## Context

`Hashie::Mash#log_collision?` (`vendor/hashie/v5.2.0/lib/hashie/mash.rb`) warns when a key names a method the
Mash responds to. Ruby's `Hash` includes `Enumerable` (`zip`, `cycle`, ...) and `Kernel` (`object_id`), so
`mash_spec.rb:141-145` (`object_id`) and `mash_spec.rb:198-205` (`zip`) expect a warning. The ruby-compat
`Hash` (`packages/ruby-compat/lib/hash.ts`) answers neither, so `rbObjRespondTo(mash, "zip")` and
`rbObjRespondTo(mash, "objectId")` are false and trails stays silent. The two examples are parked in
`packages/hashie/test/mash.test.ts` under `BLOCKED: ruby-compat-hash-answers-enumerable-zip-cycle-and-object-id`.

## Acceptance criteria

- [ ] ruby-compat `Hash` answers `zip`, `cycle` (Enumerable) and `objectId` (Kernel), mirroring MRI.
- [ ] The two parked hashie examples are un-skipped and pass.
