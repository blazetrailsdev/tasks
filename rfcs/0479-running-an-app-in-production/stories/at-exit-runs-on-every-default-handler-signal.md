---
title: "at_exit runs on every signal default_handler raises for, and not after SYSTEM_DEFAULT"
status: in-progress
updated: 2026-12-31
rfc: "0479-running-an-app-in-production"
cluster: process-lifecycle
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12116
claim: "2026-12-31T13:29:58Z"
assignee: "at-exit-runs-on-every-default-handler-signal"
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

## Re-checked 2026-12-30

Against trails `b4a4ce85df`. Where this note and the text above disagree, this note is current.

Ran with `atExit(() => console.log("end"))`. SIGTERM prints `end`. SIGQUIT, SIGALRM and SIGUSR2 print nothing. SIGTERM after `trap("TERM", "SYSTEM_DEFAULT")` prints `end`, where Ruby prints nothing.

SIGUSR1 is ruled on below.

## Ruling 2026-12-30

The operator chose to leave SIGUSR1 out. The second criterion is met by a receipt at the call site that gives Node's debugger as the reason.
