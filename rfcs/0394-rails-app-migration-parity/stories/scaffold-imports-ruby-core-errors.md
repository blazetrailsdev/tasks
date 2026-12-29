---
title: "scaffold-imports-ruby-core-errors"
status: in-progress
updated: 2026-12-29
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12042
claim: "2026-12-29T22:15:43Z"
assignee: "app-migration-readiness-mixed-shallow-nesting"
blocked-by: null
closed-reason: null
---

# Scaffolded classes import the Ruby core errors ruby-compat ports

## Context

`EXTERNAL` (`packages/app-parity/lib/scaffold.ts:24`) maps only `StandardError` and `NotImplementedError` to `@blazetrails/ruby-compat`. Any other core error a class inherits from is written as `declare const RuntimeError: any;` with a "has no known port" TODO (`scaffold.ts:196`). That typechecks, but the constant does not exist at run time, so `class X extends RuntimeError` throws a ReferenceError when the file is loaded.

`ruby-compat` ports these errors: `packages/ruby-compat/lib/argument-error.ts`, `runtime-error.ts`, `key-error.ts`, `type-error.ts`. A gem that hits it is rotp, whose `Base32Error` inherits from `RuntimeError`; `trails-parity gem init rotp` shows it.

## Acceptance criteria

- [ ] A class whose superclass is a core error that `@blazetrails/ruby-compat` exports imports it from there, in `scaffold` and in `gem init`.
- [ ] A constant the app or gem defines itself under the same name still wins.
- [ ] A test loads a scaffolded file with such a class, not only typechecks it.
