---
title: "include()/extend() take a module list, as Module#include(*modules)"
status: draft
updated: 2026-12-07
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: ["ruby-compat", "warden"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Ruby `Module#include(*modules)` takes any number of modules and appends them in reverse argument order (`rb_mod_include`, `vendor/ruby/v3.3.11/eval.c:1193-1213`, which runs `append_features` then `included` for each, last argument first). ruby-compat's `include(klass, mod)` (`packages/ruby-compat/lib/include.ts:1603`) takes exactly one module, so `include(Example, Helpers, Mock)` silently drops `Mock` (found porting warden's `spec_helper.rb` `config.include(Warden::Test::Helpers)` / `Mock`; trails#11150 worked around it with two `include` calls in `packages/warden/test/test/mock.test.ts`).

## Acceptance criteria

- `include(klass, ...modules)` and `extend(obj, ...modules)` accept a module list, processed last-first as `rb_mod_include` / `rb_extend_object` do, each with its own `appendFeatures` / `included` hook.
- A ruby-compat test asserts ancestor order for `include(K, A, B)` matches Ruby (`[K, A, B]`).
- warden's `mock.test.ts` collapses its two calls into one.
