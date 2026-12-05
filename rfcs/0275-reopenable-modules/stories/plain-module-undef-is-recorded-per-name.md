---
title: "ruby-compat: a plain-module undef entry is recorded per name, not per table"
status: done
updated: 2026-12-05
rfc: "0275-reopenable-modules"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11131
claim: "2026-12-05T02:26:23Z"
assignee: "plain-module-undef-is-recorded-per-name"
blocked-by: null
closed-reason: null
---

## Context

`rbModUndefMethod`'s plain-object arm (`packages/ruby-compat/lib/object.ts`, trails#11115) records the module in `UNDEF_METHOD_TABLES`. `rbModAppendFeatures`' plain arm (`packages/ruby-compat/lib/include.ts`) then copies any own enumerable `undefined` member of that module as an undef entry. The set marks a whole table, so once a module undefines `b`, an unrelated `a: undefined` member is also copied as an undef. Ruby's undef entry is per method: `rb_undef` adds one `VM_METHOD_TYPE_UNDEF` entry for `id` to the module's method table (`vendor/ruby/v3.3.11/vm_method.c:1900-1923`, the add at `:1922`).

## Acceptance criteria

- [ ] The plain-module undef is recorded per name, e.g. a `WeakMap<object, Set<string>>`, and `rbModAppendFeatures` copies an `undefined` member as an undef only for a recorded name.
- [ ] A ruby-compat test: a module that undefines `b` and holds an unrelated `a: undefined` does not hide `a` on an includer's superclass.
