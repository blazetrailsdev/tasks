---
title: "A production app over TLS survives a killed worker, a restart and a TERM"
status: draft
updated: 2026-12-30
rfc: "0000-running-an-app-in-production"
cluster: process-lifecycle
packages: ["trailties", "rackup", "solid-queue", "pg"]
deps:
  [
    "pg-tls-file-and-channel-binding-params-reach-the-engine",
    "cluster-restart-honours-stop-during-reboot",
    "rack-node-thread-pool-trim-shutdown-and-thread-options",
    "bin-jobs-exits-after-its-supervisor-shuts-down",
    "ruby-compat-kernel-at-exit",
  ]
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The other stories in this RFC each test one fault. Nothing tests them together, in an app that runs as it would in production. `scripts/generated-app-smoke.sh` boots a compiled app in production mode, but on SQLite, and it does not kill or restart anything.

This story owns the end-to-end row of the RFC's Verification table. It waits for the stories it exercises. `cluster-restart-honours-stop-during-reboot` brings the other two cluster stories with it, and the TLS file story brings `pg-sslmode-prefer-and-allow-try-tls`.

## Acceptance criteria

- [ ] A script generates an app with `--database=postgresql`, builds it, and boots it in production mode against a PostgreSQL server that accepts only TLS, with `sslmode=verify-full` and `sslrootcert`.
- [ ] The app runs `trails server` with 2 workers, and `bin/jobs` beside it. A request enqueues a job, and the job runs.
- [ ] After one worker is killed with SIGKILL, the cluster is back to 2 workers, and requests are answered.
- [ ] After a full restart (SIGUSR2), requests are answered by new workers.
- [ ] After TERM, `trails server` and `bin/jobs` each exit with status 0. No child process and no pidfile is left.
- [ ] Every wait is for a condition, with a limit, and a step that fails prints the logs of the processes.
- [ ] CI runs it, in a lane that has PostgreSQL.
