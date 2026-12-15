---
title: "PermissionsPolicy#resolve_source runs a Proc source with the context as self (instance_exec)"
status: draft
updated: 2026-12-15
rfc: "0291-actionpack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`ActionDispatch::PermissionsPolicy#resolve_source`
(`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/http/permissions_policy.rb:177-188`)
runs a Proc source as `context.instance_exec(&source)`, so the block's `self` is the
controller. trails' `resolveSource` (`packages/actionpack/lib/action-dispatch/http/permissions-policy.ts`)
calls `source(context)`, passing the context as an argument instead of binding it as
`this`. `content_security_policy.rb`'s `resolve_source` has the same `instance_exec`.

## Acceptance criteria

- [ ] A Proc source runs with `context` as `this` (`source.call(context)`), as `instance_exec` binds `self`; `PolicySource`'s function type is `(this: unknown) => string | string[]`.
- [ ] `permissions-policy.test.ts`'s dynamic directive tests and any app-side callers use the `this` form.
