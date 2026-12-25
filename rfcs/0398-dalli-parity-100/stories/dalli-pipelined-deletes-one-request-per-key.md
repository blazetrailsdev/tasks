---
title: "dalli-pipelined-deletes-one-request-per-key"
status: done
updated: 2026-12-25
rfc: "0398-dalli-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11822
claim: "2026-12-25T19:44:36Z"
assignee: "dalli-deadline-slot-on-thread-current"
blocked-by: null
closed-reason: null
---

## Context

`Client#pipelinedDeletes` (packages/dalli/lib/client.ts:1009) sends one `deleteMultiReq` per server (`:1018`). Upstream's multi-server path is `make_delete_requests` / `finish_requests` (vendor/dalli/v5.5.0/lib/dalli/pipelined_deleter.rb:70-99): one `server.request(:pipelined_delete, key, req_options)` per key, dropping a key whose request raises a non-network `DalliError`, then one `server.request(:finish_pipelined_delete, keys_for_server.size)` per server. `deleteMultiReq` belongs only to the single-server path (`single_server_delete_multi`).

`pipelinedSets` in the same file already has this shape: `Base#pipelinedSet` returns the frame for one key and `Base#noop` sends the frames. Found in the review of trails#11714, where it did not fit the LOC ceiling. The reviewer saw no behaviour difference.

`Base#finishRequest` must finish `pipelinedDelete` with `finishUnansweredRequestBang`, as vendor/dalli/v5.5.0/lib/dalli/protocol/base.rb:331 does. Otherwise a server that takes the writes but never answers is retried forever.

## Acceptance criteria

- [ ] `pipelinedDeletes` requests `pipelinedDelete` per key and `finishPipelinedDelete` per server, with the rescue ladders and debug messages of `make_delete_requests` and `finish_requests`.
- [ ] `Base#finishRequest` handles `pipelinedDelete` as upstream does, with a test that `deleteMulti` gives up on servers that never answer the noop.
- [ ] The delete_multi tests in `packages/dalli/test/client.trails.test.ts` still pass.
