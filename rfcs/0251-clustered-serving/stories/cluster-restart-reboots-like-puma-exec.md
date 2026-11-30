---
title: "cluster-restart-reboots-like-puma-exec"
status: in-progress
updated: 2026-11-30
rfc: "0251-clustered-serving"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#10930
claim: "2026-11-30T01:58:35Z"
assignee: "cluster-restart-reboots-like-puma-exec"
blocked-by: null
closed-reason: null
---

## Context

Puma's `Launcher#restart!` (SIGUSR2) fires `before_restart` and then
`Kernel.exec`s the server, so the new process boots from scratch: plugins start
again and `after_booted` fires again. Solid Queue's fork-mode plugin depends on
that (`vendor/solid_queue/v1.7.2/lib/puma/plugin/solid_queue.rb:47-62`): its
`before_restart` only stops the fork, and the re-exec'd process's `after_booted`
forks a new one. Its monitor thread also dies with the exec.

`packages/rackup/lib/cluster.ts` `restart()` restarts workers in-process. It
fires `beforeRestart` and never re-boots, so in fork mode Solid Queue stays
stopped, and the still-running `monitor_solid_queue` sees the fork gone and
INTs the primary.

## Acceptance criteria

- [ ] A USR2 restart of the cluster primary re-runs plugin starts and `after_booted`, as Puma's exec does, without leaving the old process's plugin state (monitors, supervisors) running.
- [ ] `PluginForkTest` "stop the queue on puma's restart" (`packages/solid-queue/test/integration/puma/plugin-fork.test.ts`) runs unskipped and passes.
