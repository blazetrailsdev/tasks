---
title: "prepend into a plain-object module"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: new surface with no caller"
---

## Context

Ruby's `Module#prepend` works on any module receiver
(`rb_mod_prepend`, `vendor/ruby/v3.3.11/eval.c:1196`; `rb_prepend_module`,
`vendor/ruby/v3.3.11/class.c:1430`). ruby-compat's `rbModPrependFeatures`
(`packages/ruby-compat/lib/include.ts`) always writes to `klass.prototype`.
So `prepend(plainObjectModule, other)` throws `TypeError: Cannot read
properties of undefined` instead of prepending into a plain-object module,
one of the two module shapes CLAUDE.md, "A Ruby module is a JS object or a JS
class", sanctions. Found while probing trails#11231's prepend write-through.

## Acceptance criteria

- `prepend(mod, other)` with a plain-object `mod` puts `other`'s instance
  methods ahead of `mod`'s own, with `super` reaching `mod`'s. When `mod` is
  reopenable, the result reaches `mod`'s live includers as the class-module
  arm does (`_prependIntoIncluders`).
- Tests in `packages/ruby-compat/test/include.test.ts` for both arms.
