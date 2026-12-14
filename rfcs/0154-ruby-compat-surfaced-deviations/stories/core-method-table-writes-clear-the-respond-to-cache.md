---
title: "Core method-table writes clear the respond_to? cache"
status: draft
updated: 2026-12-07
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`_methodBound` (`packages/ruby-compat/lib/object.ts`) caches `respond_to?` answers per prototype by `methodCacheSerial`. trails#11110 made a cached miss re-check `OBJECT_METHOD_TABLE`, but entries added later to `ENUMERABLE_METHOD_TABLE`, `CLASS_METHOD_TABLE` and the reopened seats are plain assignments that do not bump the serial, so a miss cached before the defining module loads stays false. MRI clears the method cache on every `rb_define_method` (`rb_clear_method_cache`, `vendor/ruby/v3.3.11/vm_method.c`).

## Acceptance criteria

- A write to any of those tables invalidates the `respond_to?` cache (as `rbModDefineMethod` does through `rbClearMethodCache`), with no per-call cost on a cache hit.
- A test for each table: miss, add the entry, answer true.
