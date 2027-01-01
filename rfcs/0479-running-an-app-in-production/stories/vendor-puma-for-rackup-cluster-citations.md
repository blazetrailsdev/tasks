---
title: "Vendor Puma v8.0.2 so the rackup cluster's citations are checkable"
status: in-progress
updated: 2027-01-01
rfc: "0479-running-an-app-in-production"
cluster: server
packages: ["rackup", "solid-queue"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#12172
claim: "2027-01-01T17:21:44Z"
assignee: "example-chat-bin-jobs-exits-after-its-command"
blocked-by: null
closed-reason: null
---

# Vendor Puma v8.0.2 so the rackup cluster's citations are checkable

## Context

`packages/rackup/lib/cluster.ts`, `dsl.ts`, `plugin.ts`, `plugin/tmp-restart.ts`
and the Node handler's cluster-worker path port Puma (RFC 0251 and
`rackup-cluster-worker-timeout`, trails#10986), but Puma is not in
`vendor/sources.lock.json`, so `pnpm vendor:recite` and the parity tooling
cannot check any `puma-8.0.2/lib/puma/...` cite. Those cites today point at
the released gem's files (e.g. `cluster.rb:174-182`, `cluster.rb:612-624`,
`cluster/worker_handle.rb:95-119`, `cluster/worker.rb:125-145`,
`configuration.rb:176-180`, `dsl.rb:1178-1222`). Puma `v8.0.2` is commit
`8085b75e79e3f7f1a96e5b488d74a71f62edd24d`. The tests use names from
`test/test_integration_cluster.rb` at that tag (`test_worker_timeout`,
`test_worker_boot_timeout`, `test_worker_check_interval`).

## Acceptance criteria

- `vendor/sources.lock.json` pins `puma` at `v8.0.2` / `8085b75e79e3f7f1a96e5b488d74a71f62edd24d`, mirrored like the other sources.
- Every Puma cite in `packages/rackup` and `packages/solid-queue/lib/puma` is rewritten to `vendor/puma/v8.0.2/...` and passes `pnpm vendor:recite`.
- The rackup cluster/DSL tests that port Puma tests are matched by the test-compare tooling, or the reason they cannot be is recorded.

## Re-checked 2026-12-30

Against trails `b4a4ce85df`. Where this note and the text above disagree, this note is current.

Read: `vendor/sources.lock.json` has no Puma entry.

The four `rackup-cluster-*` and `cluster-restart-*` stories in this RFC, and the thread pool story, port Puma code. They wait for this one, so that each can cite a pinned file.
