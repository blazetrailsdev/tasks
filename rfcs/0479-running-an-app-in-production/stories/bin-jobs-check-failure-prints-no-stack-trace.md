---
title: "bin-jobs-check-failure-prints-no-stack-trace"
status: in-progress
updated: 2027-01-01
rfc: "0479-running-an-app-in-production"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12156
claim: "2027-01-01T04:52:01Z"
assignee: "bin-jobs-check-exits-with-a-connection-open"
blocked-by: null
closed-reason: null
---

## Context

`Cli#check` (`packages/solid-queue/lib/cli.ts`) throws `new SystemExit(1)` on an invalid configuration, mirroring `exit 1 unless configuration.check` (`vendor/solid_queue/v1.7.2/lib/solid_queue/cli.rb`, `def check`). The generated `bin/jobs` (`packages/solid-queue/lib/generators/solid-queue/install/templates/bin/jobs.tt:8`) ends on `await Cli.start(rbArgv())` and does not catch it.

Ruby ends the process on an uncaught `SystemExit` with its status and prints nothing. Node prints the source line and a stack trace. Checked on 2026-12-31 by throwing `new SystemExit(1)` at the top level of a module that imports `@blazetrails/activesupport/node`: it printed `SystemExit: exit` with a stack. `bin/jobs check` itself was not run.

Node also exits 1 for any uncaught error, so a `SystemExit` with another status, 0 included, would lose its status.

`packages/trailties/lib/bin.ts` catches `SystemExit` and calls `setExitCode(error.status)`. A template change does not reach an application that already has a `bin/jobs`. Related: `bin-jobs-check-exits-with-a-connection-open`, which touches the same entry point.

## Acceptance criteria

- [ ] `bin/jobs check` on an invalid configuration prints only its own errors and exits 1, with no stack trace.
- [ ] A test runs the generated `bin/jobs check` with an invalid configuration and asserts the status and stderr.
- [ ] `packages/solid-queue/test/cli.test.ts` "check exits 1 and prints invalid recurring task errors" still passes unchanged.
