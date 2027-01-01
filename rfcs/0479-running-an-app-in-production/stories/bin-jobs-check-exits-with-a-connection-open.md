---
title: "bin-jobs-check-exits-with-a-connection-open"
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

`Cli#start` (`packages/solid-queue/lib/cli.ts`) calls `exit()` once `Supervisor.start` returns, so `bin/jobs` ends with a database connection open. `Cli#check` and thor's `help` return from the same `await Cli.start(rbArgv())` (`packages/solid-queue/lib/generators/solid-queue/install/templates/bin/jobs.tt:8`) and do not exit. In Ruby (`vendor/solid_queue/v1.7.2/lib/solid_queue/cli.rb`, `def check`) the process ends when the script does.

In Node, `bin/jobs check` on a valid configuration stays alive while an application that connected to PostgreSQL at boot holds its socket. This follows from reading the code; it was not reproduced.

`Cli#check` itself cannot call `exit()`: "check exits 0 and prints OK message for a valid configuration" (`packages/solid-queue/test/cli.test.ts`) asserts that `start(["check", ...])` returns. `packages/trailties/lib/bin.ts` shows the shape for an entry point: `exit()` after the command returns.

## Acceptance criteria

- [ ] `bin/jobs check` on a valid configuration and `bin/jobs help` exit with status 0 with a connection open in the process.
- [ ] A test runs the generated `bin/jobs check` against an application that holds a connection and sees it exit.
- [ ] The release notes say what an application with an existing `bin/jobs` adds, if the fix is in the template.
