---
title: "redis-fake-server-on-redis-mock"
status: done
updated: 2026-12-20
rfc: "0397-redis-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11638
claim: "2026-12-20T22:00:44Z"
assignee: "redis-fake-server-on-redis-mock"
blocked-by: null
closed-reason: null
---

# redis: run fake-server.trails.test.ts on the RedisMock port

## Context

`packages/redis/test/support/redis-mock.ts` ports `vendor/redis/v6.1.1/test/support/redis_mock.rb` (`RedisMock.start`, `RedisMock.start_with_handler`, `RedisMock::Server`). `packages/redis/test/redis/fake-server.trails.test.ts` still runs its own inline `node:net` server and RESP parser (`serve`, `parse`). The harness story deferred this conversion to stay under the PR LOC ceiling.

## Acceptance criteria

- [ ] `fake-server.trails.test.ts` serves through `RedisMock.startWithHandler` (or `Generic#redisMockWithHandler`), and its inline `createServer` / `parse` are gone.
- [ ] Every existing test in the file still passes, with no test name changed.
