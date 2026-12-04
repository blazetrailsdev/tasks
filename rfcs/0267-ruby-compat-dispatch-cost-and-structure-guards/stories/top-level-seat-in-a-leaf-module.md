---
title: "top-level-seat-in-a-leaf-module"
status: in-progress
updated: 2026-12-03
rfc: "0267-ruby-compat-dispatch-cost-and-structure-guards"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11071
claim: "2026-12-03T20:56:39Z"
assignee: "method-send-row-after-reader-cache-is-remeasured"
blocked-by: null
closed-reason: null
---

## Context

`exception-detailed-message-seated-on-every-entry` needs `Exception#detailed_message`
(`vendor/ruby/v3.3.11/error.c:1657` `exc_detailed_message`) defined in
`packages/ruby-compat/lib/exception.ts`. Its body reaches `ArgumentError`
(`check_highlight_keyword`, `error.c:1511`), `RuntimeError`
(`rb_decorate_message`, `vendor/ruby/v3.3.11/eval_error.c:128`), `rbInspect` and
`rbModToS`. `argument-error.ts` and `runtime-error.ts` extend `StandardError`,
which extends `Exception`. `object.ts` reaches `type-error.ts`, `name-error.ts`
and other `Exception` subclasses. So a static import of any of these from
`exception.ts` evaluates a subclass while `Exception` is still in TDZ, when
`dist/exception.js` is loaded first.

CLAUDE.md, "Call-time constant resolution", allows a namespace seat for this,
not a slot. The one namespace, `TopLevel`, is defined in `object.ts:199`, so
`exception.ts` cannot read it either.

## Acceptance criteria

- [ ] `TopLevel` (and its `TopLevelConstants` / `ConstantTable` types) is defined
      in a module with no runtime imports, and `object.ts` re-exports it.
      `object.ts` keeps the `ENV` accessor seat.
- [ ] `argument-error.ts` and `runtime-error.ts` seat their classes on `TopLevel`
      (`TopLevel.ArgumentError = ArgumentError`), typed through
      `TopLevelConstants`.
- [ ] A decision is recorded for how `exception.ts` reaches `rbInspect` and
      `rbModToS` at call time. Options: `rb_class_name` through
      `rbClassPath` (`classpath.ts`, which has no imports; MRI's
      `rb_decorate_message` reads `rb_class_name`, `variable.c:483`), and an
      operator ruling for `rbInspect`.
- [ ] A plain-node import of each built `ruby-compat/dist/*.js` file as the
      entry module hits no TDZ.
