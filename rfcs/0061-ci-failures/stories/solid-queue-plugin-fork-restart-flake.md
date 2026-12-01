---
title: "solid-queue-plugin-fork-restart-flake"
status: blocked
updated: 2026-12-01
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-01T17:52:41Z"
assignee: "ar-shared-fork-leaked-transaction-writers"
blocked-by: "Not investigated to root cause in trails#10973; no recurrence found in ~400 recent CI runs; waiting on a recurrence with logs."
closed-reason: null
---

# solid-queue PluginForkTest "stop the queue on puma's restart" flakes on MariaDB

## Context

`packages/solid-queue/test/integration/puma/plugin-fork.test.ts` > `PluginForkTest` > `stop the queue on puma's restart` failed after ~9.7s on Active Record MariaDB Tests (1) for trails#10953, a PR touching only trails-tsc's openapi plugin (run 46546396400, job 142298366920). Rails counterpart: `vendor/solid_queue/.../test/integration/puma/plugin_fork_test.rb`.

## Acceptance criteria

- [ ] Root-cause the timing dependence (restart wait / process supervision) and make the test deterministic.
- [ ] No failure across repeated MariaDB lane runs.
