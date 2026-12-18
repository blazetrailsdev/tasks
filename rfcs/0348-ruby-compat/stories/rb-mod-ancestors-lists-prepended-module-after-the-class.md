---
title: "rbModAncestors lists a prepended module after the class; instance_method's owner is the class"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: ancestry listing edge"
---

## Context

Restated 2026-12-07 against trails `159a4e5e22`, after trails#11215 deleted the
`Module` carrier; the defect survives on plain-object modules.

Ruby's `prepend` lists the module before the class (`rb_mod_ancestors`,
`vendor/ruby/v3.3.11/class.c:1570`), and `K.instance_method(:m).owner` is the
prepended module when it defines `m` (`method_owner`,
`vendor/ruby/v3.3.11/proc.c:1988`).

Measured: `class K { m() {} }; const P = { m() {} }; prepend(K, P);` then
`rbModAncestors(K)[0] === K` and `rbModInstanceMethod(K, "m").owner !== P`
(`packages/ruby-compat/lib/include.ts:407`, `:621`). `prepend` records the
module in the same registry `include` uses, so ancestry cannot tell them apart.

## Acceptance criteria

- `rbModAncestors(K)` lists a prepended module before `K`, most recently
  prepended first.
- `rbModInstanceMethod(K, mid).owner` is the prepended module when it supplies
  `mid`, and `K` when only the class body does.
- The record is kept by `prepend` / `rbModPrependFeatures` (a prepended-modules
  record distinct from the include one), not derived by comparing descriptors.
- Tests cover a plain-object module and a class module, each prepended to a
  class that also defines the method.
