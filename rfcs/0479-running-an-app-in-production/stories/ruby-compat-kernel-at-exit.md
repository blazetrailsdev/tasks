---
title: "Solid Queue deletes its pidfile when the process exits"
status: in-progress
updated: 2026-12-31
rfc: "0479-running-an-app-in-production"
cluster: process-lifecycle
packages: ["solid-queue"]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#12128
claim: "2026-12-31T17:59:50Z"
assignee: "bin-jobs-exits-after-its-supervisor-shuts-down"
blocked-by: null
closed-reason: null
---

## Context

`SolidQueue::Supervisor::Pidfile#set_at_exit_hook`
(`vendor/solid_queue/v1.1.3/lib/solid_queue/supervisor/pidfile.rb:49-51`) is
`at_exit { delete if ::Process.pid == pid }`. ruby-compat has no `Kernel#at_exit`
(`rb_f_at_exit`, `vendor/ruby/v3.3.11/eval_jump.c`) and the `ProcessAdapter`
(`packages/ruby-compat/src/process-adapter.ts`) has no exit hook, so
`packages/solid-queue/src/supervisor/pidfile.ts`'s `setAtExitHook` is empty and
carries `@missingRailsCall at_exit — CONVERGEABLE ruby-compat-kernel-at-exit`.
Node's `exit` event runs synchronously only, so an async block (Pidfile's
`delete` is async fs) needs a decided shape.

## Acceptance criteria

- ruby-compat ports `Kernel#at_exit` (LIFO, as MRI runs them) over a process-adapter hook.
- `Pidfile#setAtExitHook` registers `delete if Process.pid == pid` and its receipt is removed.

## Re-checked 2026-12-30

Against trails `b4a4ce85df`. Where this note and the text above disagree, this note is current.

The first criterion is done: `atExit` exists (`packages/ruby-compat/lib/process-adapter.ts:578`, trails#11964). Only the second is left. `setAtExitHook` is still empty (`packages/solid-queue/lib/supervisor/pidfile.ts:72`).

`atExit` takes a synchronous block, so the hook deletes the file with the synchronous `File` methods. The question of what an async block does no longer needs an answer here.
