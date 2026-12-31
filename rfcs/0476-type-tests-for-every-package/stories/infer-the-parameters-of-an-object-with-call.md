---
title: "infer-the-parameters-of-an-object-with-call"
status: in-progress
updated: 2026-12-31
rfc: "0476-type-tests-for-every-package"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12100
claim: "2026-12-31T01:00:02Z"
assignee: "callback-objects-and-listeners-type-their-parameters"
blocked-by: null
closed-reason: null
---

## Context

A parameter typed `((x: X) => R) | { call(x: X): R }` gives no type to the callback of an object literal, `{ call: (x) => … }`: TS7006. A function has a `call` of its own, from `Function.prototype`, so the union offers two contextual types and the callback gets neither. trails#12084 fixed route constraints (`packages/actionpack/lib/action-dispatch/routing/mapper.ts`) and OmniAuth phases (`packages/omniauth/lib/omniauth.ts`) by giving the function arm the object's `call`: `(Call["call"] & Call) | Call`.

The same union is on main at these lines, found by grep and not compiled one by one:

```text
packages/actionpack/lib/action-dispatch/middleware/host-authorization.ts:101
packages/actionpack/lib/action-dispatch/middleware/ssl.ts:32
packages/actionpack/lib/action-dispatch/routing/mapper.ts:108
packages/activerecord/lib/scoping/default.ts:11
packages/activerecord/lib/scoping/named.ts:22
packages/activesupport/lib/callbacks.ts:42
packages/activesupport/lib/error-reporter.ts:275
packages/activesupport/lib/notifications/fanout.ts:71,73
packages/flipper/lib/adapter-builder.ts:11
packages/i18n/lib/config.ts:12
packages/rack/lib/builder.ts:12
packages/ruby-compat/lib/logger.ts:12
packages/zeitwerk/lib/loader.ts:51
```

A deprecation behavior (`packages/activesupport/lib/deprecation/behaviors.ts:70`) cannot use this fix: `arity_coerce` calls an object of three arguments and one of four with different types.

## Acceptance criteria

- At each site above that an app or library can pass an object to, an unannotated `{ call: (…) => … }` infers its parameters, and a function, a class with a static `call` and an annotated callback still compile. A site where the callback takes no argument, or that is internal, is named in the PR and left.
- Each package changed has a type test with a valid and an invalid object form.
- Types only: no run-time change, and no `any` added.
