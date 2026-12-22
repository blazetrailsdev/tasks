---
title: "Port Manager and Launcher"
status: draft
updated: 2026-12-22
rfc: "0000-sidekiq-gem-port"
cluster: sidekiq-server
packages: [sidekiq]
deps: [sidekiq-fetch-and-processor, sidekiq-scheduled, sidekiq-metrics]
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`manager.rb` (134 lines) and `launcher.rb` (283): the processor pool, the heartbeat, and the quiet and stop sequence.

## Acceptance criteria

- [ ] Both files are ported.
- [ ] `manager_test.rb` (4), `launcher_test.rb` (9) and `actors_test.rb` (5) are ported under their Ruby names and pass.
- [ ] The README documents what a job that never awaits does to the heartbeat (RFC Design, Concurrency), and a test pins the behaviour.
- [ ] `parity:api` lists no missing member in these files.
