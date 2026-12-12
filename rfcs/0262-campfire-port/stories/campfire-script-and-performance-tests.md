---
title: "Campfire: port script/admin/reset-password and the performance tests"
status: ready
updated: 2026-12-12
rfc: "0262-campfire-port"
cluster: null
packages: []
deps:
  - campfire-solid-stack-tables-and-worker
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`script/admin/reset-password` and its test are ported by trails#11378. `test/performance/chatter.js` and `create_dummy_cookies.rb`, which generates the `cookies.txt` that `chatter.js` reads, are not on main. A working port of both is in trails commit `cd02376367` under `examples/chat/test/performance/`, taken out of trails#11378 because it cannot pass before `campfire-solid-stack-tables-and-worker`.

That `chatter.js` was run with `grafana/k6` against a development server and does not pass yet:

- All 60 WebSocket connections were refused with `Request origin not allowed: http://localhost`. Upstream runs it in its own environment, `vendor/campfire/v1.5.13/config/environments/performance.rb`, which sets `action_cable.disable_request_forgery_protection = true` and seeds 10,000 users and sessions. That file is unported.
- All 100 message posts answered 500, `No unique index found for id`, raised from `packages/solid-cable/lib/message.ts` `broadcast`. `db/` has no Solid Cable table; `campfire-solid-stack-tables-and-worker` adds it.

`vendor/campfire/v1.5.13/test/performance/cookies.txt` (10,000 lines, 2 MB) is generated output and is not committed.

## Acceptance criteria

- `test/performance/chatter.js` and `create_dummy_cookies.rb` are ported.
- `config/environments/performance.rb` is ported.
- `cookies.txt` is committed, or a documented step generates it.
- `chatter.js` runs against the performance environment with its subscriptions confirmed and its messages posted.
