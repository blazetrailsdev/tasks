---
title: "PermissionsPolicy's resolveSource renders its errors with JSON.stringify, not inspect, and raises a bare Error"
status: draft
updated: 2026-09-05
rfc: "0082-ruby-ts-idiom-conversion-classes"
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

The other sites this story listed are converged onto `rbInspect` or have no Ruby counterpart
(`packages/activerecord/test/support/config.ts:31` is a trails-invented message). One file is left:
`resolveSource` in `packages/actionpack/lib/action-dispatch/http/permissions-policy.ts:306-316`, the
port of `resolve_source`
(`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/http/permissions_policy.rb:172-189`). It
differs from Rails three ways:

- the unexpected-source message renders `JSON.stringify(source)`, where Rails renders
  `source.inspect`;
- the missing-context message interpolates the bare function, where Rails renders `source.inspect`;
- both raise a bare `Error`, where Rails raises `RuntimeError`.

## Acceptance criteria

- [ ] Both messages render the source through `rbInspect`, and both raise ruby-compat's `RuntimeError`.
- [ ] A test pins the unexpected-source message for a value that `inspect` and JSON spell differently
      (`nil`, or a Hash).
- [ ] The permissions-policy tests are green and `pnpm parity:api:calls` does not regress.
