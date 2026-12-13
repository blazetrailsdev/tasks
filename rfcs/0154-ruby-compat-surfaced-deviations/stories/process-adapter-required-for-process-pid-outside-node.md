---
title: "process-adapter-required-for-process-pid-outside-node"
status: in-progress
updated: 2026-12-13
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11395
claim: "2026-12-13T14:30:11Z"
assignee: "fileutils-cp-r-and-ln-s-unported"
blocked-by: null
closed-reason: null
---

## Context

`Process.pid` raises "No process adapter configured…" (`packages/ruby-compat/lib/process-adapter.ts:133`) outside Node, and activerecord reads it on every statement-pool access (`packages/activerecord/lib/connection-adapters/statement-pool.ts:73`), so a React Native app must hand-register a whole `ProcessAdapter` (argv, cwd, stdio, signals) to run one query.

Found building `examples/react-native-notes` (trails#10425), which works around it in the example; see its README row 9.

## Acceptance criteria

- ruby-compat ships a minimal single-process adapter used when no host adapter is found (pid, empty env/argv, console-backed stdio), or `Process.pid` has a non-Node default.
- activerecord connects and queries outside Node with no process adapter registered.
