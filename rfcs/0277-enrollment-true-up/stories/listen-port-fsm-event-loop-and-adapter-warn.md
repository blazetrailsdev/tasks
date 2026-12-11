---
title: "listen-port-fsm-event-loop-and-adapter-warn"
status: in-progress
updated: 2026-12-11
rfc: "0277-enrollment-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11362
claim: "2026-12-11T18:19:34Z"
assignee: "activejob-object-serializer-converge-to-8-1"
blocked-by: null
closed-reason: null
---

## Context

`packages/listen/lib/listener.ts` copies `Listen::FSM`'s members onto `Listener`: `Listener.states` (`vendor/listen/v3.9.0/lib/listen/fsm.rb` `ClassMethods#states`), `waitForState` (`fsm.rb:55-65`), and the private `_transition` / `_state`. Rails gets these through `include Listen::FSM` (`listener.rb:22`). `Listener` also stands in for `Event::Loop` (`event/loop.rb`): it starts `Listen::Thread.new("wait_thread")` running `Processor#loop_for`, but `Loop`'s `:pre_start`/`:starting`/`:started`/`:stopped` states, `wait_for_state(:started, timeout: MAX_STARTUP_SECONDS)` and `Error::NotStarted` (`loop.rb:45-60`) are missing. `Listen.adapter_warn` / `adapter_warn_behavior` (`logger.rb:14-60`) are also unported. `fsm.rb`, `event/loop.rb` and `error.rb` keep PARCEL_WATCHER rows in `packages/listen/parity.config.ts`, but `@parcel/watcher` replaces neither an FSM nor the processing loop.

## Acceptance criteria

- Port `Listen::FSM` to `packages/listen/lib/fsm.ts` and include it into `Listener`, and port `Event::Loop` to `event/loop.ts` and drive it from `Listener`'s state callbacks, as `listener.rb:59-75` does.
- Port `adapter_warn` / `adapter_warn_behavior` in `logger.ts`, and `listen.rb:11-12`'s load-time `Listen.logger.info` lines ("Listen loglevel set to", "Listen version", which needs `Listen::VERSION`) in `listen.ts`.
- Port `fsm_spec.rb` and `event/loop_spec.rb`, and replace their unported rows. The `@noRailsEquivalent CONVERGEABLE` receipts on `Listener.states` / `waitForState` are removed.
