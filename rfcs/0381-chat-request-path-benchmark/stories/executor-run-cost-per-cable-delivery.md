---
title: "Executor run!: cost per Action Cable worker task"
status: in-progress
updated: 2026-12-30
rfc: "0381-chat-request-path-benchmark"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trails#12053
claim: "2026-12-30T01:15:36Z"
assignee: "association-scope-cost-per-chat-post"
blocked-by: null
closed-reason: null
---

## Context

Measured by the chat bench's cable pass (`CPU_PROF=1`, 100 sockets, 100 posts; trails `49f7e94eb6`, c7i.4xlarge, 2026-12-29). Shares are of the web core's busy time while posts were handled, 93 ms per post. The profiler raises CPU, so read them as shares.

Each Action Cable worker task runs inside `app.executor.wrap`, as in Rails. `ExecutionWrapper#run!` alone is 4.1% (38 µs), once per delivery: it runs the `:run` hooks (query cache, connection handling).

- `packages/actioncable/lib/engine.ts` (`action_cable.set_work_hooks`), against `vendor/rails/v8.1.4.1/actioncable/lib/action_cable/engine.rb:76`
- `packages/activesupport/lib/execution-wrapper.ts:81` and `:217`, against `vendor/rails/v8.1.4.1/activesupport/lib/active_support/execution_wrapper.rb:122`

## Acceptance criteria

- [ ] The hooks that run for one worker task are listed for trails and Rails, and any extra hook or work is converged
- [ ] The site's share of a `PASS=cable CPU_PROF=1` profile, or a named micro-benchmark, is quoted before and after
- [ ] Behavior is unchanged, and any code that exists only for speed carries its `@perf` receipt
