---
title: "dalli-client-get-multi-yielding"
status: draft
updated: 2026-12-20
rfc: "0398-dalli-parity-100"
cluster: null
packages: []
deps:
  - dalli-api-pipelined-getter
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

`Client#get_multi` with a block calls `get_multi_yielding` (vendor/dalli/v5.5.0/lib/dalli/client.rb:869-878). That method yields each hit inside `Instrumentation.trace_with_result('get_multi', ...)`, counts the hits as it yields, and records them through `record_hit_miss_metrics`. The trails `Client#getMulti` (packages/dalli/lib/client.ts:81) instead builds the whole hash through `getMultiHash` and then runs the block outside the span. `get_multi_yielding` runs through `PipelinedGetter#process` (vendor/dalli/v5.5.0/lib/dalli/pipelined_getter.rb), which is not ported.

Found in the review of trails#11606.

## Acceptance criteria

- [ ] `Client#getMultiYielding` is ported under its Rails name, with the block yielded inside the `get_multi` span and per-yield hit counting.
- [ ] `getMulti` with a block dispatches to it, as client.rb does.
- [ ] A test covers the yielded span's hit and miss counts.
