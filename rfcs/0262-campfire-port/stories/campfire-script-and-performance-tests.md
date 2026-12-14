---
title: "Campfire: port the performance tests and the performance environment"
status: in-progress
updated: 2026-12-13
rfc: "0262-campfire-port"
cluster: null
packages: []
deps:
  - campfire-solid-stack-tables-and-worker
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11410
claim: "2026-12-13T21:46:04Z"
assignee: "campfire-script-and-performance-tests"
blocked-by: null
closed-reason: null
---

## Context

`script/admin/reset-password` and its test land with trails#11378, so only the performance tests are left.

A draft port of `test/performance/chatter.js` and `create_dummy_cookies.rb`, which generates the `cookies.txt` that `chatter.js` reads, is in trails commit `cd02376367` under `examples/chat/test/performance/`. A later commit of trails#11378 removes both files. `git fetch origin refs/pull/11378/head` gets the commit after that PR is squashed and its branch deleted.

The draft was run with `grafana/k6` against a development server, and it fails:

- All 60 WebSocket connections were refused with `Request origin not allowed: http://localhost`. Upstream runs it in its own environment, `vendor/campfire/v1.5.13/config/environments/performance.rb`, which sets `action_cable.disable_request_forgery_protection = true` and seeds 10,000 users and sessions. That file is unported.
- All 100 message posts answered 500, `No unique index found for id`, raised from `packages/solid-cable/lib/message.ts` `broadcast`. `db/` has no Solid Cable table; `campfire-solid-stack-tables-and-worker` adds it.

`vendor/campfire/v1.5.13/test/performance/cookies.txt` (10,000 lines, 2 MB) is generated output, so it is generated before a run and not committed.

## Acceptance criteria

- `test/performance/chatter.js` and `create_dummy_cookies.rb` are ported.
- `config/environments/performance.rb` is ported.
- A documented step generates `cookies.txt`, and the file is ignored by git.
- `chatter.js` runs against the performance environment with its subscriptions confirmed and its messages posted.
