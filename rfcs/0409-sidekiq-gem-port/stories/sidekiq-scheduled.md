---
title: "Port the scheduled poller"
status: in-progress
updated: 2026-12-26
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-server
packages: [sidekiq]
deps: [sidekiq-api-sets]
deps-rfc: []
est-loc: 350
priority: null
pr: sidekiq#1
claim: "2026-12-26T19:36:30Z"
assignee: "sidekiq-scheduled"
blocked-by: null
closed-reason: null
---

## Context

`scheduled.rb` (235 lines), including the `ZPOPBYSCORE` Lua script and the poll-interval jitter.

## Acceptance criteria

- [ ] The file is ported; the Lua script is byte-identical to upstream's.
- [ ] The 6 tests of `scheduled_test.rb` are ported under their Ruby names and pass.
- [ ] `parity:api` lists no missing member in these files.
