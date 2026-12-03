---
title: "rackup: trails server keeps an idle connection open as long as Puma does"
status: in-progress
updated: 2026-12-03
rfc: "0271-request-path-performance-second-profile"
cluster: cluster-mode
packages: ["rackup", "trailties"]
deps: []
deps-rfc: []
est-loc: 120
priority: 1
pr: trails#11036
claim: "2026-12-03T07:05:52Z"
assignee: "trails-server-keeps-idle-connections-as-long-as-puma"
blocked-by: null
closed-reason: null
---

## Context

Measured on 2026-12-02 on a c7i.4xlarge: the twelve-dollar-server example at trails `804d3060dc` in single mode on one physical core with 2 GB, k6 on four other cores running the challenge's `bench/load.js` (each user waits 3-15 s between requests), against the Rails submission under Puma on the same core.

`Node.run` sets `server.keepAliveTimeout` only when
`options.persistentTimeout` is given
(`packages/rackup/lib/handler/node.ts:183-186`), and nothing gives it: the
`trails server` command does not pass one and the config DSL
(`packages/rackup/lib/dsl.ts`) has no `persistentTimeout` member. So every
trails server runs with Node's default of 5 seconds. Puma's
`persistent_timeout` default is far longer (20 s in Puma 6, 65 s in Puma 7;
puma is not vendored, so check the release RFC 0251 was written against), and
the Rails submission sets 75.

With users pausing 3-15 s between requests, a 5 s timeout closes most
connections before they are reused:

| Users | Keep-alive  | New connections/s | CPU per request | p95      | p99      |
| ----- | ----------- | ----------------- | --------------- | -------- | -------- |
| 4,000 | 5 s         | 198 of 337 req/s  | 1,330 us        | 16 ms    | 105 ms   |
| 4,000 | 75 s        | 0                 | 1,278 us        | 15 ms    | 96 ms    |
| 8,000 | 5 s         | 389 of 662 req/s  | 1,236 us        | 1,058 ms | 1,421 ms |
| 8,000 | 75 s        | 0                 | 1,185 us        | 176 ms   | 1,853 ms |
| 8,000 | Rails, 75 s | n/a               | 1,200 us        | 119 ms   | 202 ms   |

8,000 users is a full core for both servers (about 850 req/s at 1.19 ms). At
that point a request on a new connection waits to be accepted, which is the
one-second p95 the multi-core runs showed at 8,000 users per core for every
worker count. The 75 s rows were produced by setting
`server.keepAliveTimeout` from a preload hook, not by a trails option.

## Acceptance criteria

- `trails server` with no configuration keeps an idle connection open for
  Puma's default `persistent_timeout`, in single mode and in each cluster
  worker, with `headersTimeout` kept above it.
- The config DSL accepts `persistentTimeout` (Puma's `persistent_timeout`)
  and it reaches the server in both modes; a test in `packages/rackup/test/`
  covers the default and the override.
- The generated `config/puma.ts` template matches the Rails template's
  setting if the Rails one sets it.
- A 4,000-user run of the twelve-dollar-server example shows no steady stream
  of new connections.
