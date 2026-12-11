---
title: "listen-port-event-processor-loop"
status: in-progress
updated: 2026-12-11
rfc: "0277-enrollment-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11349
claim: "2026-12-11T13:08:44Z"
assignee: "activejob-serializers-converge-to-8-1-module-state"
blocked-by: null
closed-reason: null
---

## Context

trails#11344 split `Listen::Event::Processor` into `packages/listen/lib/event/processor.ts`, with `_process_changes` only. The rest of `vendor/listen/v3.9.0/lib/listen/event/processor.rb` is unported, which leaves its unported-files row as CONVERGEABLE:

- the constructor's `reasons` parameter (`:8-13`);
- `loop_for` (`:17-30`), `_wait_until_events_calm_down`, `_wait_until_no_longer_paused`, `_check_stopped`, `_sleep`, `_remember_time_of_first_unprocessed_event`, `_reset_no_unprocessed_events`, `_deadline`, `_wait_until_events` and `_flush_wakeup_reasons` (`:36-99`);
- `_process_changes`' `_reset_no_unprocessed_events` call and `::Listen::Thread.rescue_and_log` (`:103`, `:116-119`).

`Listener`'s `setTimeout` scheduler (`_scheduleProcessChanges`) stands in for `Event::Loop` and the processor loop. `Event::Config#sleep` (`event/config.rb:23-25`) has no caller until the loop is ported.

## Acceptance criteria

- Port the remaining `Processor` methods at their Rails names, and `Event::Config#sleep`, driven from the listener the way `Event::Loop` drives them.
- Port `spec/lib/listen/event/processor_spec.rb`, and delete the `/event/processor.rb` unported row from `packages/listen/parity.config.ts`.
