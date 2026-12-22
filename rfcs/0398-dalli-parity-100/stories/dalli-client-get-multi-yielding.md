---
title: "dalli: port Client#get_multi_yielding over memjs"
status: in-progress
updated: 2026-12-22
rfc: "0398-dalli-parity-100"
cluster: dalli-api
packages: ["dalli"]
deps:
  - dalli-exclude-wire-layer-from-parity
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11701
claim: "2026-12-22T06:10:51Z"
assignee: "dalli-client-append-prepend-gat-over-memjs"
blocked-by: null
closed-reason: null
---

## Context

`Client#get_multi` with a block calls `get_multi_yielding` (vendor/dalli/v5.5.0/lib/dalli/client.rb:869-878). That method yields each hit inside `Instrumentation.trace_with_result('get_multi', ...)`, counts the hits as it yields, and records them through `record_hit_miss_metrics`. The trails `Client#getMulti` (packages/dalli/lib/client.ts:81) instead builds the whole hash through `getMultiHash` and then runs the block outside the span. Upstream, `get_multi_yielding` runs through `PipelinedGetter#process` (vendor/dalli/v5.5.0/lib/dalli/pipelined_getter.rb). Under RFC 0398 that file is excluded from parity (dalli stays a memjs wrapper), so the port reads the keys through memjs and yields each hit as it arrives.

Found in the review of trails#11606.

## Acceptance criteria

- [ ] `Client#getMultiYielding` is ported under its Rails name, with the block yielded inside the `get_multi` span and per-yield hit counting.
- [ ] `getMulti` with a block dispatches to it, as client.rb does.
- [ ] A test covers the yielded span's hit and miss counts.
