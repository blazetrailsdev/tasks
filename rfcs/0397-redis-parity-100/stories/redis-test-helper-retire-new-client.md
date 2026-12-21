---
title: "redis-test-helper-retire-new-client"
status: in-progress
updated: 2026-12-21
rfc: "0397-redis-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11687
claim: "2026-12-21T21:19:31Z"
assignee: "redis-distributed-transactions-and-connection-tests"
blocked-by: null
closed-reason: null
---

# redis: retire newClient/newDistributed for the Helper::Client / Helper::Distributed ports

## Context

`packages/redis/test/helper.ts` exports `newClient` / `newDistributed`. They have no counterpart in `vendor/redis/v6.1.1/test/helper.rb`, where every test gets its client from `Helper::Client#_new_client` (helper.rb:239) or `Helper::Distributed#_new_client` (helper.rb:315) through `Generic#setup` (helper.rb:94). trails#11638 ported `Generic`, `Client` and `Distributed`, but six test files still use the invented factories.

## Acceptance criteria

- [ ] Every redis test file builds its client through `new Client()` / `new Distributed()` with `setup` / `teardown`, as its Ruby file's `include Helper::Client` / `Helper::Distributed` does.
- [ ] `newClient` and `newDistributed` are deleted from `test/helper.ts`.
