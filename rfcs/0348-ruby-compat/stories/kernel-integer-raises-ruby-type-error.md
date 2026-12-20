---
title: "kernel-integer-raises-ruby-type-error"
status: draft
updated: 2026-12-20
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

# ruby-compat: kernelInteger raises the JS TypeError, not Ruby's TypeError

## Context

`packages/ruby-compat/lib/kernel-integer.ts:74,100,105` throw `new TypeError(...)` without importing `./type-error.js`, so they raise the JS built-in `TypeError` and not ruby-compat's `TypeError < StandardError` (`packages/ruby-compat/lib/type-error.ts`). Ruby's `Kernel#Integer(nil)` raises the core `TypeError` (`vendor/ruby/v3.3.11/object.c` `rb_convert_to_integer`). redis-rb's `test_arset_coerces_index` (`vendor/redis/v6.1.1/test/lint/arrays.rb:41`) asserts `TypeError`; `packages/redis/test/lint/arrays.ts` can only match the JS class today.

## Acceptance criteria

- [ ] `kernelInteger` raises ruby-compat's `TypeError` at all three sites. Callers that catch `TypeError` (`kernel-integer.ts:57` and others) catch the Ruby class.
- [ ] `arset coerces index` in `packages/redis/test/lint/arrays.ts` asserts the ruby-compat `TypeError`.
