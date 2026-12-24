---
title: "dalli: port Ring#pipeline_consume_and_ignore_responses and drop its skip row"
status: done
updated: 2026-12-24
rfc: "0398-dalli-parity-100"
cluster: null
packages: []
deps:
  - dalli-client-quiet-multi-over-memjs
  - dalli-client-with-deadline-and-ttl-integration-tests
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11788
claim: "2026-12-24T04:41:00Z"
assignee: "dalli-port-ring-pipeline-consume-and-ignore-responses"
blocked-by: null
closed-reason: null
---

## Context

`Dalli::Ring#pipeline_consume_and_ignore_responses` (`vendor/dalli/v5.5.0/lib/dalli/ring.rb:100-109`) is in the `ring.rb` `scopedSkipGroups` row of `packages/dalli/parity.config.ts`, added by trails#11688 because `dalli-exclude-wire-layer-from-parity` listed it as wire-only.

It is not wire-only from the caller's side. `Client#quiet` calls it in its `ensure`, unless `defer_drain` is set (`vendor/dalli/v5.5.0/lib/dalli/client.rb:474`), and `Client#drain_deferred_responses` calls it (`client.rb:521`). RFC 0398 ports both methods over memjs (`dalli-client-quiet-multi-over-memjs`, `dalli-client-with-deadline-and-ttl-integration-tests`), so the flush of the queued writes belongs under this Rails name. While the row stands, `parity:api` does not notice if the port puts that flush somewhere else.

Raised in the review of trails#11688. The operator was asked whether to keep the row and has not ruled; confirm when triaging this story.

Converged shape: `Ring#pipelineConsumeAndIgnoreResponses` in `packages/dalli/lib/ring.ts` walks the servers, skips one with no quiet writes pending, flushes the rest, and swallows a `NetworkError` per server, as ring.rb does. `Client#quiet` and `Client#drainDeferredResponses` call it.

## Acceptance criteria

- [ ] The `pipeline_consume_and_ignore_responses` row is gone from `packages/dalli/parity.config.ts`, and `docs/ruby-ts-conventions.md` is regenerated.
- [ ] `Ring#pipelineConsumeAndIgnoreResponses` is ported with the `ring.rb:100-109` control flow, over memjs.
- [ ] `Client#quiet` and `Client#drainDeferredResponses` flush through it.
- [ ] `pnpm parity:api --package dalli --missing` does not list it.
