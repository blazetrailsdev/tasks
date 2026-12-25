---
title: "mem-cache-store.test.ts: a memcached ECONNRESET turns a read into a miss"
status: draft
updated: 2026-12-25
rfc: "0061-ci-failures"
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

`Action Cable Redis Tests` failed once on trails#11841, a PR that does not touch
the cache store or dalli
([job](https://github.com/blazetrailsdev/trails/actions/runs/51721579024/job/159889776255)).
One of 237 tests failed:

```text
W -- : localhost:11211 failed (count: 0) Error: ECONNRESET   (04:09:50.698)
W -- : localhost:11211 failed (count: 0) Error: ECONNRESET   (04:09:50.813)
W -- : localhost:11211 is down
× MemCacheStoreTest > coder is used during handle expired entry when expired  8ms
AssertionError: expected +0 to be 1
```

- The test is `packages/activesupport/test/cache/behaviors/cache-store-coder-behavior.ts:108`,
  a port of `cache_store_coder_behavior.rb:97` in
  `vendor/rails/v8.1.4.1/activesupport/test/cache/behaviors/`. It matches the
  Rails body, so the test is not the thing to change.
- dalli marks a server down after `socketMaxFailures: 2`
  (`packages/dalli/lib/protocol/connection-manager.ts:53`) and leaves it down for
  `downRetryDelay: 30` seconds (`:51`). MemCacheStore treats a down server as a
  miss, which would give the 0 loaded entries seen here.

Not established: whether those warnings belong to this test or to another one in
the same run, and who reset the connection (the server, the runner's port proxy,
or our client reusing a closed socket). Two things to check first: the
`memcached` service in that job has no health check, unlike `redis` beside it,
and `closeIfClosedByPeerBang` in the same file only sees a close that has
already reached the client.

## Acceptance criteria

- [ ] The source of the `ECONNRESET` is identified and written in the PR body,
      with a reproduction if it is in our client.
- [ ] The cause is fixed where it lies: in dalli's port, converged to the
      vendored gem's behavior, or in the CI service setup.
- [ ] The test keeps its Rails name and body, with no retry or skip added.
- [ ] `mem-cache-store.test.ts` passes 50 runs in a row against a local memcached.
