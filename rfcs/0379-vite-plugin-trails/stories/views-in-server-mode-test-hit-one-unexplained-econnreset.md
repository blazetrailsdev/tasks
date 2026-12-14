---
title: "Views in server mode test hit one unexplained ECONNRESET"
status: draft
updated: 2026-12-14
rfc: "0379-vite-plugin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Seen once while fixing red-bea25cdd (trails#11414), on a local full-file run of
`packages/vite-plugin-trails/test/application.trails.test.ts` with host load around 30:
`views in server mode > precompiles the views in process and serves a changed one` failed after 36s
(a normal run is 16s) with `TypeError: fetch failed`, cause `read ECONNRESET`. The throw comes from
a `fetch` of `/pages/home`; which call is not known, and the server's output was not captured.
It has not been seen on CI.

What is already ruled out or tried:

- 38 further runs of that test alone (6 serial, 32 at eight files in parallel) all passed.
- Node's default 5s `keepAliveTimeout` with a blocked event loop does not reset a pending request:
  on Node 26.13 a server blocked for 4 to 9s still answers, over raw TCP and `fetch`.

Known difference, not shown to be the cause: `DevServer#createServerMode`
(`packages/vite-plugin-trails/lib/dev-server.ts`) leaves `keepAliveTimeout` at Node's default,
where rackup's Node handler sets `persistentTimeout` (65s) and `headersTimeout`
(`packages/rackup/lib/handler/node.ts:244-245`).

Parallel `vitest` processes in one worktree collide in the app-template global setup. To add load,
copy the test file several times and run the copies in one `vitest` process.

## Acceptance criteria

- The cause of the reset is identified from a captured failure (server output, exit status and which
  request failed), and fixed in the server or the test, whichever is at fault.
- If it cannot be reproduced, the test's `fetch` failure reports the server's output and exit status,
  so the next occurrence can be diagnosed.
- The test is not skipped and its assertions are not loosened.
