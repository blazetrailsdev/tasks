---
title: "ruby-compat: a later include into a reopenable module attaches nested modules without hooks"
status: in-progress
updated: 2026-12-04
rfc: "0275-reopenable-modules"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11115
claim: "2026-12-04T21:21:11Z"
assignee: "later-include-walk-fires-no-nested-hooks"
blocked-by: null
closed-reason: null
---

## Context

`rb_include_module`'s subclass walk (`vendor/ruby/v3.3.11/class.c:1189-1215`) runs `include_modules_at` alone for each existing includer: no `append_features`, no `included` / `prepended` hook. trails' later-include walk (`_includeIntoIncluders`, `packages/ruby-compat/lib/include.ts`, trails#11109) calls `rbModAppendFeatures(klass, other)` / `rbModPrependFeatures(klass, other)`. Those attach `other`'s recorded nested modules through `include()` / `prepend()` (the `moduleIncludesKey` loops), which fire the nested modules' hooks and Concern `appendFeatures` / `prependFeatures` on the includer.

## Acceptance criteria

- [ ] The walk attaches `other` and its nested modules with no hook and no Concern `append_features`, matching `include_modules_at` (`class.c:1253`).
- [ ] A ruby-compat test: a module nested in `other` with an `included` hook is attached to an existing includer of a reopenable module, and the hook does not fire for that includer.
