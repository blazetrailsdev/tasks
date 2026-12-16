---
title: "Timezone#== reads other.timezone through a typed reader, not Reflect.get"
status: draft
updated: 2026-12-16
rfc: "0296-activerecord"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Internal::Timezone#==` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/type/internal/timezone.rb:20-28`) is `super && timezone == other.timezone`, reading `other`'s timezone through a protected reader. The trails port (`packages/activerecord/lib/type/internal/timezone.ts`, `equals`, added in trails#11503) reads it untyped with `Reflect.get(other, "_timezone")`. Narrowing the parameter to `ValueType & Timezone` hits TS2320 in the interface merge of `Date` / `DateTime` / `Time` with `Timezone`, and a cast is held by the `parity:types:casts` gate.

## Acceptance criteria

- `Timezone` exposes a typed `timezone` reader (Rails `timezone`, protected), and `equals` reads `other.timezone` after an `instanceof`- or `is_a?`-style narrowing, with no `Reflect.get` and no cast.
- The cast count stays the same or goes down, and the "connection in local time" base tests still pass.
