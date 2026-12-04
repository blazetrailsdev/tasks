---
title: "ruby-compat: the reopenable mark, and include() records a reopenable module's includers"
status: in-progress
updated: 2026-12-04
rfc: "0275-reopenable-modules"
cluster: mechanism
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11109
claim: "2026-12-04T18:24:17Z"
assignee: "ruby-compat-reopenable-module-mark"
blocked-by: null
---

## Context

RFC § Design 1–2. Today each site keeps its own `_includers` set filled by an
`included` hook (`packages/actionview/lib/helpers/form-helper.ts:1122-1140`,
`text-helper.ts:406-431`, `routing-url-for.ts:34-62`). `include()` fires
`included` even when the module's table is already in the ancestry
(`packages/ruby-compat/lib/include.ts:1596-1600`), so FormHelper's hook records
a re-including subclass.

## Acceptance criteria

- [ ] `reopenable` symbol exported from `@blazetrails/ruby-compat/include`.
- [ ] `include()` / `prepend()` record `WeakRef(klass.prototype)` for a reopenable `mod`, privately to ruby-compat.
- [ ] No record when `isModuleMethodTablePresent(klass, mod)` (`include_modules_at`, `vendor/ruby/v3.3.11/class.c:1253`).
- [ ] A module including a reopenable module records nothing itself; the class that later includes it is recorded.
- [ ] A module that is an instance of a plain class (RFC 0266 § Design) is marked by a non-enumerable `[reopenable]` own member on the instance, and `include()` records its includer; a `static [reopenable]` on that class does not mark its instances.
- [ ] Tests for each arm in `packages/ruby-compat/test/include.test.ts`.

## Verification

From the trails repo:

```sh
pnpm vitest run packages/ruby-compat/test/include.test.ts
```
