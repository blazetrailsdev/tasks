---
title: "writebook-forwarded-header-initializer"
status: done
updated: 2026-12-27
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11949
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/writebook/v1.2.9/config/initializers/forwarded_header.rb:1-15` defines `DropForwardedHeader`, a middleware that deletes `HTTP_FORWARDED`, and inserts it before `ActionDispatch::RemoteIp`. `examples/electron-writebook/config/initializers/` has no counterpart, so a request with both `X-Forwarded-For` and `Forwarded` raises `IpSpoofAttackError` (`packages/actionpack/lib/action-dispatch/middleware/remote-ip.ts:160`).

The test ported for it, `examples/electron-writebook/test/controllers/sessions-controller.test.ts:54` (`create records the proxy's client IP over a client-sent Forwarded header`), therefore fails on `main` at f941932db4. No CI job runs the example's suite, so nothing reports it.

## Acceptance criteria

- `config/initializers/forwarded-header.ts` ports `DropForwardedHeader` and inserts it before `ActionDispatch::RemoteIp`, as `forwarded_header.rb:15` does.
- `create records the proxy's client IP over a client-sent Forwarded header` passes.
- `pnpm parity:app writebook --level config` counts the initializer as matched.
