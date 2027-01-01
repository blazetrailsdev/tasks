---
title: "example-chat-bin-jobs-exits-after-its-command"
status: in-progress
updated: 2027-01-01
rfc: "0479-running-an-app-in-production"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12172
claim: "2027-01-01T17:21:44Z"
assignee: "example-chat-bin-jobs-exits-after-its-command"
blocked-by: null
closed-reason: null
---

## Context

`examples/chat/bin/jobs:10` ends on `await Cli.start(rbArgv());`. It is a copy of the template trails#12156 replaced (`packages/solid-queue/lib/generators/solid-queue/install/templates/bin/jobs.tt`), so it keeps both faults: `bin/jobs check` and `bin/jobs help` keep running while a connection is open, and a failed `check` prints a stack trace.

In Ruby, `vendor/solid_queue/v1.7.2/lib/generators/solid_queue/install/templates/bin/jobs` ends on `SolidQueue::Cli.start(ARGV)`. The process ends when the script does, and the `SystemExit` of a failed `check` (`vendor/solid_queue/v1.7.2/lib/solid_queue/cli.rb`, `def check`) sets the status and prints no trace.

Found by review of trails#12156, from reading; not run.

## Acceptance criteria

- [ ] `examples/chat/bin/jobs` ends as `templates/bin/jobs.tt` does: it catches `SystemExit`, calls `exit(error.status)`, and calls `exit()` once `Cli.start` returns.
- [ ] In `examples/chat`, `bin/jobs check` exits with status 0 on a valid configuration while a connection is open, and with 1 and no stack trace on an invalid one.
