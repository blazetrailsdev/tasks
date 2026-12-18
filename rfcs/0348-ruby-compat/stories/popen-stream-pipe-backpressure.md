---
title: "popen-stream-pipe-backpressure"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: memory nicety, no caller"
---

## Context

`IO.popen`'s block form (trails#11039) streams the child's stdout through `ChildProcessAdapter#popenStream` (`packages/ruby-compat/lib/child-process-adapter.ts`) into an `IO.pipe` writer. `PipeBuffer` (`packages/ruby-compat/lib/io.ts`, beside `PIPE_CAPACITY = 64 * 1024`) accepts writes without limit and has no hook that fires when the reader drains it. So a block that reads slowly lets the child's output pile up in memory. A kernel pipe blocks the child at its capacity instead (`rb_io_s_pipe`, `vendor/ruby/v3.3.11/io.c:11828`).

## Acceptance criteria

- `PipeBuffer` gains a drain notification that fires when a read brings `length` below `PIPE_CAPACITY`.
- `popenStream` pauses `child.stdout` (and `child.stderr` under `err: "out"`) once the pipe holds `PIPE_CAPACITY` bytes or more, and resumes it on drain.
- A ruby-compat test shows that a child writing more than 64KiB to a reader that does not read stays paused, and finishes once the block reads.
