---
title: "Response#await_commit waits on a MonitorMixin condition, not a hand-rolled cv"
status: draft
updated: 2026-12-19
rfc: "0291-actionpack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`ActionDispatch::Response` includes `MonitorMixin` and waits on a monitor
condition (`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/http/response.rb:112`,
`:209` `@cv = new_cond`, `:224-234` `await_commit` / `await_sent` as
`synchronize { @cv.wait_until { ... } }`). The commit/send transitions
broadcast under `synchronize`.

trails' `Response` (`packages/actionpack/lib/action-dispatch/http/response.ts`,
`awaitCommit` / `awaitSent` / `sentBang` / `commitBang`) keeps a hand-rolled
`cv` array of resolvers instead. trails#11556 routed its wait through
`getAsyncContext().blocking` (`_waitCv`, receipted CONVERGEABLE with this
story) so a Live action's pool task can commit inside a playground tab, where
there is no AsyncLocalStorage. ruby-compat's `MonitorConditionVariable`
(`packages/ruby-compat/lib/monitor.ts`, `wait` at ~`:295`) already does this.

## Acceptance criteria

- `Response` includes ruby-compat's `MonitorMixin`; `cv` is `newCond()`.
- `awaitCommit` / `awaitSent` are `synchronize(() => cv.waitUntil(...))`;
  the commit and send transitions broadcast under `synchronize`, as Rails does.
- `_waitCv` and its receipt are deleted.
- `live-response.trails.test.ts` "a turn awaits a commit made by a pool task it
  queued, without AsyncLocalStorage" still passes, and `live-response.test.ts`
  / `live-stream.test.ts` pass.
