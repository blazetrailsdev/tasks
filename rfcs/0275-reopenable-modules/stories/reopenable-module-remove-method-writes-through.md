---
title: "ruby-compat: remove_method on a reopenable module reaches its includers"
status: in-progress
updated: 2026-12-04
rfc: "0275-reopenable-modules"
cluster: mechanism
packages: ["ruby-compat", "actionpack"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11115
claim: "2026-12-04T21:21:11Z"
assignee: "later-include-walk-fires-no-nested-hooks"
blocked-by: null
closed-reason: null
---

## Context

RFC 0275's write-through copies a reopenable module's later `define_method`
onto its recorded includers, but § Non-goals ("A live shared method table")
leaves `remove_method` / `undef_method` after include unported. Ruby's
includers share the module's method table (`rb_include_module`,
`vendor/ruby/v3.3.11/class.c:1179`), so a removal reaches them.

Rails' `actionpack/test/abstract/collector_test.rb:32-44` ("register mime
types on method missing") does `AbstractController::Collector.remove_method
:js` and then `assert_not_respond_to collector, :js` on an existing
`MyCollector` instance. In trails (`packages/actionpack/test/abstract-controller/collector.test.ts`,
trails#11079) `delete Collector.js` leaves `MyCollector.prototype.js`, so the
test is parked under `it.skip` pending this story.

## Acceptance criteria

- [ ] ruby-compat ports `Module#remove_method` for a plain-object module (`rbModRemoveMethod`), and on a reopenable module it deletes `mid` from each live includer whose own `mid` is still the module's copy, restoring the next ancestor's method, as `rb_include_module`'s shared table gives.
- [ ] `collector.test.ts`'s "register mime types on method missing" runs (no `it.skip`), using that removal.
- [ ] ruby-compat tests cover: a class's own method is not removed; a lower module's copy is restored.

## Verification

From the trails repo:

```sh
pnpm vitest run packages/actionpack/test/abstract-controller/collector.test.ts
grep -n "it.skip(\"register mime types" packages/actionpack/test/abstract-controller/collector.test.ts  # 0 hits
```
