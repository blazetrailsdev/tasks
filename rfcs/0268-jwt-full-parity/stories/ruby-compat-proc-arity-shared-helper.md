---
title: "ruby-compat: port Proc#arity and drop jwt-id's private arity helper"
status: in-progress
updated: 2026-12-07
rfc: "0268-jwt-full-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11228
claim: "2026-12-07T14:41:00Z"
assignee: "jwt-jwk-rsa-set-port"
blocked-by: null
closed-reason: null
---

## Context

`packages/jwt/lib/claims/jwt-id.ts` ports `validator.arity == 2` (`vendor/ruby-jwt/v3.3.1/lib/jwt/claims/jwt_id.rb:21`) through a module-private `arity()` helper tagged `@noRailsEquivalent PERMANENT`. The helper computes `Proc#arity` (`vendor/ruby/v3.3.11/proc.c:2872`, `method_def_arity` at `:2808`) from `rbIseqMinMaxArity`, using the same formula as ruby-compat's `Method#arity` (`packages/ruby-compat/lib/method.ts`). ruby-compat has no `Proc#arity` for a JS function, so every other port that needs one would have to write its own.

## Acceptance criteria

- ruby-compat exports `rbProcArity(proc)` (MRI `proc_arity`), with an MRI citation and tests for a required-only lambda, an optional-parameter lambda and a rest-parameter lambda.
- `Method#arity` and jwt-id's `validator.arity` both use it.
- The private `arity()` helper and its `@noRailsEquivalent` receipt are deleted from `jwt-id.ts`.
