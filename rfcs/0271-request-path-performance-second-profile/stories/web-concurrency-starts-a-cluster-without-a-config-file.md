---
title: "rackup: WEB_CONCURRENCY starts a cluster without a config file"
status: in-progress
updated: 2026-12-03
rfc: "0271-request-path-performance-second-profile"
cluster: cluster-mode
packages: ["rackup", "examples"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11044
claim: "2026-12-03T13:00:15Z"
assignee: "cluster-worker-memory-is-2-8x-a-puma-worker"
blocked-by: null
closed-reason: null
---

## Context

Measured on 2026-12-02 on a c7i.4xlarge (8 physical cores): the twelve-dollar-server example at trails `804d3060dc`, each worker pinned to its own physical core with 2 GB per worker, k6 on four other cores, 90 s holds of the challenge's `bench/load.js`, against the Rails submission under Puma with the same worker count.

`WEB_CONCURRENCY=2` with no `config/puma.ts` started one process, not a
cluster. `Node.run` (`packages/rackup/lib/handler/node.ts:150-165`) only
builds a `DSL`, and so only reads the variable
(`packages/rackup/lib/dsl.ts:50`), when `DSL.configFiles` finds a file, and
`packages/rackup/lib/cluster.ts:264` has the same guard. The
twelve-dollar-server example ships no `config/puma.ts`, so the variable does
nothing there. Puma reads `WEB_CONCURRENCY` into its default `workers`
option whether or not a config file exists (puma is not vendored; check
`lib/puma/configuration.rb` `puma_default_options` in the Puma release RFC
0251 was written against).

## Acceptance criteria

- `WEB_CONCURRENCY=2 trails server` in an application with no
  `config/puma.ts` starts a cluster of two workers.
- An application with a config file that sets `workers` keeps the config
  file's value, as Puma's precedence has it.
- A test in `packages/rackup/test/` covers the no-config-file arm.
- `examples/twelve-dollar-server` either ships a `config/puma.ts` or is
  shown to cluster without one.
