---
title: "rack-node-half-sent-request-holds-up-shutdown"
status: in-progress
updated: 2027-01-02
rfc: "0479-running-an-app-in-production"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12210
claim: "2027-01-02T10:51:40Z"
assignee: "pg-parameter-statuses-survive-a-passed-over-host"
blocked-by: null
closed-reason: null
---

## Context

A client that has sent only part of a request holds up shutdown without limit. `Node.shutdown` in `packages/rackup/lib/handler/node.ts` awaits `server.close()`, which waits for every connection with an unfinished request. Two cases, both still up 20 s after SIGTERM:

- a fresh connection that has sent only `GET /pl`. `server.headersTimeout` does not end the wait, because Node stops checking it once `server.close()` is called;
- a `POST` whose body never completes. `readBody` waits for it on a pool thread.

Puma bounds both. On shutdown, `reactor_wakeup` hands an unfinished request to the pool (`vendor/puma/v8.0.2/lib/puma/server.rb:321-329`), where `Client#finish` waits at most `first_data_timeout` for the rest (`vendor/puma/v8.0.2/lib/puma/client.rb:293-296`).

`force_shutdown_after` (story `rack-node-force-shutdown-after-and-reap`) does not cover the first case, because the pool is shut down only after `server.close()` has finished.

## Acceptance criteria

- [ ] After SIGTERM, a connection with an unfinished request is closed once `first_data_timeout` has passed, and `first_data_timeout` is a config file setting with Puma's default.
- [ ] A test for each case above: the process exits after SIGTERM, and it fails on the current code.
- [ ] A request whose remaining bytes arrive within that time is still answered.
