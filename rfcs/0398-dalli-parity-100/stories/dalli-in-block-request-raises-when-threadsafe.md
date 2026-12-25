---
title: "dalli: raise for a same-server request inside a get_multi block when threadsafe"
status: in-progress
updated: 2026-12-25
rfc: "0398-dalli-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11862
claim: "2026-12-25T19:44:36Z"
assignee: "dalli-deadline-slot-on-thread-current"
blocked-by: null
closed-reason: null
---

## Context

Upstream, a request to the same server from inside a `get_multi` block closes the connection, and the `get_multi` raises `Dalli::DalliError` "The connection to ... closed while a get_multi was reading its replies (a request made from inside the get_multi block?)": `pipeline_next_responses` calls `raise_pipeline_closed` (vendor/dalli/v5.5.0/lib/dalli/protocol/base.rb:212-214, 590-593). The server's Monitor is re-entrant for the thread running the block, so this happens with `threadsafe: true` too.

In trails (since trails#11701) `Client#getMultiYielding` (packages/dalli/lib/client.ts) runs the block in the caller's async context while `Base#pipelinedGet` (packages/dalli/lib/protocol/base.ts) reads replies under the server's lock. With `threadsafe: false` the nested request raises as upstream. With the default `threadsafe: true` it waits for the lock and then succeeds. `docs/porting/out-of-scope.md`, "dalli's wire layer is memjs", records the difference.

Converged shape: with `threadsafe: true`, a same-server request from inside the block ends the `get_multi` with the same `DalliError`, raised from `raisePipelineClosed`. Requests from outside the block keep waiting for the lock.

## Acceptance criteria

- [ ] With `threadsafe: true`, a request to the same server from inside a `getMulti` block raises the upstream `DalliError` while that server still has replies to come.
- [ ] A concurrent request from outside the block still waits and succeeds.
- [ ] A test covers both, and the bullet in `docs/porting/out-of-scope.md` is removed.
