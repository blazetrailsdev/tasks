---
title: "ruby-compat: a cloned class shares its include registries with the original"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: class-dup edge with no caller"
---

## Context

Restated 2026-12-07 against trails `159a4e5e22`. trails#11215 deleted the
`Module` carrier with `prependOrigins` and `superMethod`, so the prepend-origin
half of the original story is moot: a prepended method's `super` is now a seat
(`rbSeatSuper`, `include.ts:1100-1102`) read by `rbCallSuper`.

`rbObjClone` / `rbObjDup` copy a class constructor through `classAlloc` +
`copyMethodTable` (`packages/ruby-compat/lib/include.ts:1476`, `:1540`,
`:1615-1640`), mirroring `rb_mod_init_copy`
(`vendor/ruby/v3.3.11/class.c:524-600`). State ruby-compat keeps outside the
object (the included-modules record, reopenable-module includer records, seat
tables keyed by prototype) is not checked to be copied rather than shared.

## Acceptance criteria

- [ ] A test clones a class that has a prepended plain-object module whose
      method calls `rbCallSuper`; it resolves to the copy's own method.
- [ ] A test includes a module into the copy and asserts the original's
      `rbModAncestors` is unchanged.
- [ ] Each registry is copied or listed in `rbObjClone`'s JSDoc as not
      carried, with the `class.c` line it corresponds to.
