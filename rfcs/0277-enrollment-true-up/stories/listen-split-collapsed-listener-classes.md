---
title: "listen-split-collapsed-listener-classes"
status: in-progress
updated: 2026-12-11
rfc: "0277-enrollment-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11344
claim: "2026-12-11T01:02:54Z"
assignee: "call-args-naming-actionview-helpers-leftovers"
blocked-by: null
closed-reason: null
---

## Context

`packages/listen/lib/listener.ts` collapses several listen gem classes into `Listener`. The members below are the gem's own private methods, living in the wrong file. trails#11316 made them TS-private, which hides them from `parity:api:naming-shape` but does not converge them:

- `_safeRelativeFromCwd`: `vendor/listen/v3.9.0/lib/listen/event/queue.rb:47` (`Event::Queue#_safe_relative_from_cwd`)
- `_squashChanges`, `_logicalActionFor`, `_calculateAddRemoveDifference`: `vendor/listen/v3.9.0/lib/listen/queue_optimizer.rb:42,61,69`
- `_processChanges`: `vendor/listen/v3.9.0/lib/listen/event/processor.rb:102` (`Event::Processor#_process_changes`)
- `_reconfigureSilencer`: `vendor/listen/v3.9.0/lib/listen/silencer/controller.rb:34`
- `_isIgnore` / `_isOnly`: `vendor/listen/v3.9.0/lib/listen/silencer.rb:85,89`

## Acceptance criteria

- Split `Event::Queue`, `QueueOptimizer`, `Event::Processor`, `Silencer::Controller` and `Silencer` into their own files, matching the gem's layout. Each method lives at its Rails name in the file that mirrors its `.rb`, with `@internal`.
- The `as unknown as` spy casts in `packages/listen/test/listen/listener.test.ts` are gone, and the specs spy on the split classes as `listener_spec.rb` does.
- `pnpm parity:changed` is green for listen.
