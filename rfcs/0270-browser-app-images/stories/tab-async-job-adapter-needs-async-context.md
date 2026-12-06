---
title: "tab-async-job-adapter-needs-async-context"
status: in-progress
updated: 2026-12-06
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11188
claim: "2026-12-06T04:24:19Z"
assignee: "tab-async-job-adapter-needs-async-context"
blocked-by: null
closed-reason: null
---

## Context

trails#11087 runs Action Cable and Turbo Streams in a playground tab. With
ActiveJob's `async` adapter, `broadcast_later` runs a `ThreadPoolExecutor`
task concurrently with the request that enqueued it. A browser has no
`AsyncLocalStorage`, so ruby-compat falls back to a single shared async
context (`packages/ruby-compat/lib/async-context-adapter.ts`,
`createFallbackAdapter`). The job and the request then interleave, and the
request's `LoadInterlockAwareMonitor#exit` raises
`ThreadError (current fiber not owner)` (`packages/ruby-compat/lib/monitor.ts`,
`exit`). The playground smoke therefore sets
`config.activeJob.queueAdapter = "inline"`.

## Acceptance criteria

- [ ] A playground tab runs `broadcast_later` on the `async` adapter while a request is in flight, without a `ThreadError`. For example, the runtime could run each `Thread` and request in turn, or use TC39 `AsyncContext` where the browser has it.
- [ ] The smoke drops `queueAdapter = "inline"` and still passes.
