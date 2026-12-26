---
title: "Port Manager and Launcher"
status: in-progress
updated: 2026-12-26
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-server
packages: [sidekiq]
deps: [sidekiq-fetch-and-processor, sidekiq-scheduled]
deps-rfc: []
est-loc: 550
priority: null
pr: sidekiq#1
claim: "2026-12-26T19:36:10Z"
assignee: "sidekiq-manager-and-launcher"
blocked-by: null
closed-reason: null
---

## Context

`manager.rb` (134 lines) and `launcher.rb` (283): the processor pool, the heartbeat, and the quiet and stop sequence.

## Acceptance criteria

- [ ] Both files are ported.
- [ ] `manager_test.rb` (4) and `launcher_test.rb` (9) are ported under their Ruby names and pass.
- [ ] The README documents what a job that never awaits does to the heartbeat (RFC Design, Concurrency), and a test pins the behaviour.
- [ ] `parity:api` lists no missing member in these files.
