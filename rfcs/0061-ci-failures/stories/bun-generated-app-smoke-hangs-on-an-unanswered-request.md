---
title: "trails server under Bun never answers a request to localhost over IPv6"
status: in-progress
updated: 2027-01-02
rfc: "0061-ci-failures"
cluster: null
packages: [rackup]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12209
claim: "2027-01-02T13:33:40Z"
assignee: "bun-generated-app-smoke-hangs-on-an-unanswered-request"
blocked-by: null
closed-reason: null
---

## Context

Under Bun, a server bound to `localhost` accepts a connection on `[::1]` and never answers it.
`127.0.0.1` works, and under Node both do. A client that resolves `localhost` to `::1` first, as `curl` does,
hangs. This blocks Bun Tests (1) on every run: `scripts/bun-generated-app-smoke.sh` requests
`http://localhost:3918/up` with `curl` and no `--max-time`, so the job runs out of its 30 minutes
before vitest starts (trails run 53286562962, attempts 1 and 2).

trails#12189 (1163c1fe47) introduced it, after the last green nightly. For every address after the
first, `packages/rackup/lib/handler/node.ts:461-464` makes an `http.createServer()`, replaces its
`connection` listener and calls `server.emit("connection", socket)` on the main server. Bun 1.4.5 does not
serve a socket that came from another `http` server. Measured with a script of its own:

| The extra listener    | Bun 1.4.5 | Node |
| --------------------- | --------- | ---- |
| `http.createServer()` | times out | 200  |
| `net.createServer()`  | 200       | 200  |

The step also hides the cause, because an unanswered request prints nothing.

## Acceptance criteria

- Under Bun, `bin/trails server` answers on every address it says it listens on, `[::1]` included.
  Node behaves as before.
- `scripts/bun-generated-app-smoke.sh` passes under Bun.
- Each `curl` in that script has a time limit, and a request that stays unanswered fails the step
  with its URL.
