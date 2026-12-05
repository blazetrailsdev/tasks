---
title: "warden-session-serializer-awaits-async-rack-session"
status: in-progress
updated: 2026-12-05
rfc: "0220-warden-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11161
claim: "2026-12-05T17:39:52Z"
assignee: "warden-session-serializer-awaits-async-rack-session"
blocked-by: null
closed-reason: null
---

## Context

Found by trails#11119's review. `Warden::SessionSerializer#fetch` / `#isStored`
(`packages/warden/lib/session-serializer.ts:35-50`; warden `session_serializer.rb`)
read `env["rack.session"]` through `hashAref`, which dispatches to the receiver's
own `get`. In a trails app that receiver is `ActionDispatch::Request::Session`,
whose `get` is async (`packages/actionpack/lib/action-dispatch/request/session.ts:162`,
lazy `loadBang`). So `Proxy#user` answers a pending Promise, `isAuthenticated()`
is `true` for an anonymous request, and `session()` answers `{}` instead of
raising `NotAuthenticated` (`packages/warden/lib/proxy.ts:184-187`).

## Acceptance criteria

- `SessionSerializer#fetch` / `#isStored` and the `Proxy` readers on that path
  (`user`, `isAuthenticated`, `session`) await an async session read
  (CLAUDE.md § "Every promise has an owner").
- `packages/trailties/test/boot-app-warden.trails.test.ts` asserts that for an
  anonymous request `warden.isAuthenticated()` is false and `warden.session()`
  raises `Warden::NotAuthenticated`.
