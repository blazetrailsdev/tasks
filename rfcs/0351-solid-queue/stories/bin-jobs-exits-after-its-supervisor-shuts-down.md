---
title: "bin/jobs exits once its supervisor has shut down, with a database connection open"
status: draft
updated: 2026-12-27
rfc: "0351-solid-queue"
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

`Cli.start` (`packages/solid-queue/src/cli.ts`) awaits `Supervisor.start` and returns. In Ruby the process ends there. In Node it ends only when no handle is open, and an application that connected to PostgreSQL at boot still holds the socket.

Seen in trailmap on `0.1.0-alpha0.19` on 2026-12-27, running `node bin/jobs --skip-recurring` in production mode against scratch databases. After a TERM the log said `Supervisor terminated gracefully` and `Shutdown Supervisor(fork)`, and the process was still alive 25 s later with one PostgreSQL socket open and no children.

Under dokku that means every deploy waits the app's whole stop timeout and then kills a worker that had already finished. No job is lost, since the claims are released first. trailmap raises that timeout to 150 s (`tasks-sync-survives-a-deploy`), so the wait gets longer.

## Acceptance criteria

- [ ] `bin/jobs` exits with status 0 once its supervisor has shut down, with a PostgreSQL connection open in the supervisor process.
- [ ] A test starts it against an application that holds such a connection, sends TERM and sees the process exit.
