---
title: "Fuzz the port against Ruby Sidekiq"
status: done
updated: 2026-12-27
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-closeout
packages: ["sidekiq"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: sidekiq#5
claim: "2026-12-27T18:03:24Z"
assignee: "sidekiq-differential-fuzzer"
blocked-by: null
closed-reason: null
---

## Context

`test/interop/interop.test.ts` runs Ruby Sidekiq and the port on one Redis with fixed inputs only.
The operator asked on 2026-12-27 for a seeded fuzzer that sends the same random work through Ruby
Sidekiq and the port and compares the results, starting with plain Sidekiq and Active Job.

## Acceptance criteria

- [ ] `pnpm fuzz --seed N` runs the same scenarios on Ruby Sidekiq 8.1.8 with Active Job 8.1.4.1 and on the port, and compares step results, job calls, callbacks and every key left in Redis.
- [ ] A failure is shrunk and printed as JSON that replays.
- [ ] Differences JS cannot avoid have their own statuses; any other accepted difference names its story in `fuzz/known.ts`.
- [ ] A daily workflow fails on a fixed seed and reports a date seed.
