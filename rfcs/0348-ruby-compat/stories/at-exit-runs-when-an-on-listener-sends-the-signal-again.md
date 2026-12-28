---
title: "at_exit runs when an on listener sends the signal again"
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

In Ruby, a `trap` block that restores the default and sends the signal again
(`trap("TERM") { trap("TERM", "DEFAULT"); Process.kill("TERM", $$) }`) still runs the `at_exit`
blocks: the second signal reaches `default_handler` (`vendor/ruby/v3.3.11/signal.c:1101`) and
`rb_ec_teardown` (`vendor/ruby/v3.3.11/eval.c:149`). Checked with ruby 3.3.11.

In trails the usual Node form of this skips them. `onDefaultSignal`
(`packages/ruby-compat/lib/process-adapter.ts:534`, trails#11964) removes its listener while a
`process.on` listener runs and installs it again in a microtask, so an `on` listener that removes
itself and calls `process.kill(process.pid, "SIGTERM")` synchronously kills the process with no
hook registered. The `at_exit` blocks and finalizers never run. A `process.once` listener that
does the same is already handled.

Staying registered at all times is not enough: `signal-exit` (3.0.7, in the lockfile) sends the
signal again only when its own listener is the sole one, so it would see the hook, not send the
signal, and the process would never end. The test "does not keep the process alive beside a
listener that counts the others" holds that case.

## Acceptance criteria

- The `at_exit` blocks and finalizers run when an `on` listener removes itself and sends the same signal again synchronously, registered before or after `atExit`.
- A process with a `signal-exit` style listener still dies of the signal, and the existing tests in `packages/ruby-compat/test/kernel-at-exit.trails.test.ts` pass unchanged.
- The new tests fail on the old code, and the JSDoc of `onDefaultSignal` no longer describes stepping aside.
