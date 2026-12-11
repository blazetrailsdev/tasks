---
title: "listen-port-logger-thread-and-monotonic-time-specs"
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

`listen-port-event-processor-loop` ported the parts of `vendor/listen/v3.9.0/lib/listen/logger.rb` (`logger`, `logger=`, `default_logger`), `thread.rb` (`rescue_and_log`, `_log_exception`, `_exception_with_causes`) and `monotonic_time.rb` (`now`) that `Event::Processor` calls, into `packages/listen/lib/logger.ts`, `thread.ts` and `monotonic-time.ts`. Their specs are unported, so `packages/listen/parity.config.ts` keeps test-file-only rows for `/logger_spec.rb`, `/thread_spec.rb` and `/monotonic_time_spec.rb`, CONVERGEABLE on this story. `Listen.adapter_warn` / `adapter_warn_behavior` (`logger.rb:14-60`) and `Listen::Thread.new` (`thread.rb:13-23`) are not ported.

## Acceptance criteria

- Port `spec/lib/listen/logger_spec.rb`, `thread_spec.rb` and `monotonic_time_spec.rb`, porting whatever of `logger.rb` / `thread.rb` they exercise (`adapter_warn`, `Thread.new`) at the Rails names.
- Delete the three test-file-only rows from `packages/listen/parity.config.ts`.
