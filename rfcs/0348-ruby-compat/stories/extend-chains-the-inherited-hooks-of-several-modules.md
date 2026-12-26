---
title: "extend-chains-the-inherited-hooks-of-several-modules"
status: draft
updated: 2026-12-26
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
closed-reason: null
---

## Context

`extend` (`packages/ruby-compat/lib/include.ts:2332-2339`) copies a module's `[inherited]` hook to the class only when the class has none. A second module's hook is dropped, and a hook has no `super` to call: `rbCallSuper` finds slots by string key.

In Ruby both run. `Kaminari::ActiveRecordExtension::ClassMethods#inherited` (`vendor/kaminari/v1.3.3/kaminari-activerecord/lib/kaminari/activerecord/active_record_extension.rb:11-14`) calls `super` first, then includes its model extension. The port (`packages/kaminari/lib/activerecord/active-record-extension.ts`, `[inherited]`) leaves the `super` out. Nothing in the repo clashes today: kaminari's is the only `[inherited]` that arrives through `extend`.

## Acceptance criteria

- Two modules that each define `[inherited]` and are extended onto one class both run on `registerSubclass`, the later one first, when each calls `rbCallSuper`.
- `rbCallSuper` from the last hook is the no-op `Class#inherited` (`vendor/ruby/v3.3.11/object.c`), not a `NoMethodError`.
- kaminari's `[inherited]` calls `super` as the gem does.
