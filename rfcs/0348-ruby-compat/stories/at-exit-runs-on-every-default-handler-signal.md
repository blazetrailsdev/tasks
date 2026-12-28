---
title: "at_exit runs on every signal default_handler raises for, and not after SYSTEM_DEFAULT"
status: draft
updated: 2026-12-28
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`default_handler` (`vendor/ruby/v3.3.11/signal.c:1101`) installs Ruby's `sighandler` for SIGINT,
SIGHUP, SIGQUIT, SIGTERM, SIGALRM, SIGUSR1 and SIGUSR2, so a process that dies of any of them
raises first and `rb_ec_teardown` (`vendor/ruby/v3.3.11/eval.c:149`) runs the `at_exit` blocks.
`onDefaultSignal` (`packages/ruby-compat/lib/process-adapter.ts:534`, trails#11964) hooks only
SIGHUP, SIGINT and SIGTERM. Checked with ruby 3.3.11 and `at_exit { puts "end" }`:

| Case                                           | Ruby           | trails                                   |
| ---------------------------------------------- | -------------- | ---------------------------------------- |
| untrapped SIGQUIT, SIGALRM, SIGUSR2            | prints `end`   | prints nothing                           |
| untrapped SIGUSR1                              | prints `end`   | not hooked (read from the code, not run) |
| `trap("TERM", "SYSTEM_DEFAULT")`, then SIGTERM | prints nothing | prints `end`                             |

`trap` (`packages/ruby-compat/lib/process-adapter.ts:695`) installs no listener for
`SYSTEM_DEFAULT`, so `onDefaultSignal` cannot tell it from an untrapped signal. In MRI
`trap_handler` (`vendor/ruby/v3.3.11/signal.c:1158`) sets `SIG_DFL` and nothing in Ruby runs.

Node reserves SIGUSR1 to start its inspector, so a listener there may interfere with it. Decide
that signal explicitly.

## Acceptance criteria

- `at_exit` blocks and finalizers run, and the process dies of the signal, for untrapped SIGQUIT, SIGALRM and SIGUSR2 as well as the three hooked today.
- SIGUSR1 does the same, or its omission is receipted at the call site with the inspector limit as the reason.
- After `trap(signal, "SYSTEM_DEFAULT")` the signal ends the process without running the blocks.
- `packages/ruby-compat/test/kernel-at-exit.trails.test.ts` covers each case, and each new test fails on the old code.
