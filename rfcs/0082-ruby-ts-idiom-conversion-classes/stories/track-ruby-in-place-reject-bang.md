---
title: "Ruby in-place reject! has no single trails spelling (extract!, Duration#initialize)"
status: draft
updated: 2026-08-16
rfc: "0082-ruby-ts-idiom-conversion-classes"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Array#extract!` has converged: `extractBang` in `packages/activesupport/lib/core-ext/array/extract.ts` removes the elements from the receiver, and its baseline row is gone. One body is left.

`Duration#initialize` (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/duration.rb:228`) runs `@parts.reject! { |k, v| v.zero? } unless value == 0` on the hash it was given. The port (`packages/activesupport/lib/duration.ts:129-145`) builds a new parts object without the zero parts, and carries `@missingRailsCall reject! — PERMANENT`. No language limit forces that: ruby-compat has `rejectBang` for a hash (`packages/ruby-compat/lib/hash.ts:1881`).

## Acceptance criteria

- [ ] The `Duration` constructor calls `rejectBang` on the parts at Rails' call site, under Rails' `value == 0` guard, and then freezes them.
- [ ] The `@missingRailsCall reject!` receipt is deleted and `pnpm parity:api:calls` is clean.
- [ ] The `duration` test files pass unchanged.
