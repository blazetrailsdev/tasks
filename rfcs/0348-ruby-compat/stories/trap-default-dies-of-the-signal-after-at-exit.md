---
title: "trap-default-dies-of-the-signal-after-at-exit"
status: draft
updated: 2027-01-01
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`trap(signal, "DEFAULT")` installs a handler that throws `SignalException` (or `Interrupt`) from a Node signal listener (`packages/ruby-compat/lib/process-adapter.ts:739-758`). Nothing catches it, so Node prints an uncaught exception trace and exits with status 1.

Ruby unwinds, runs the `at_exit` blocks and then kills itself with the signal: `rb_ec_teardown` runs the blocks, `exiting_split` records the signal (`vendor/ruby/v3.3.11/eval_error.c:475`), and `rb_ec_cleanup` calls `ruby_default_signal` (`vendor/ruby/v3.3.11/eval.c:272`).

Measured with `at_exit { puts "end" }; trap("TERM", "DEFAULT")` and then SIGTERM:

- ruby 3.3.11 prints `end`, prints no trace and dies of SIGTERM (143).
- trails prints `end`, prints the `SignalException` trace and exits 1.

`onDefaultSignal` in the same file already ends the process by the signal when nothing is trapped. "runs when DEFAULT is trapped after SYSTEM_DEFAULT" in `packages/ruby-compat/test/kernel-at-exit.trails.test.ts` asserts only the output, not how the process died. Found in review of trails#12116, which does not touch this branch.

## Acceptance criteria

- After `trap(signal, "DEFAULT")`, an uncaught `SignalException` runs the `atExit` blocks once and the process dies of that signal, with no trace.
- Any output for an uncaught SIGINT or SIGTERM is checked against ruby 3.3.11.
- "runs when DEFAULT is trapped after SYSTEM_DEFAULT" also asserts how the process died.
