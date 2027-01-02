---
title: "Cluster#stop requests a shutdown, as Puma's Launcher#stop does"
status: draft
updated: 2027-01-02
rfc: "0479-running-an-app-in-production"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Left over from the review of trails#12223 (`cluster-restart-honours-stop-during-reboot`). Line numbers are at `f9df3e06da`.

In Puma, `Launcher#stop` only sets a status and wakes the runner (`vendor/puma/v8.0.2/lib/puma/launcher.rb:158`), so a hook may call it freely. On INT, `after_stopped` is then fired from the main flow by `do_graceful_stop` (`launcher.rb:284`). On TERM, the cluster's own trap stops the workers, calls `stop`, fires `after_stopped` and exits (`vendor/puma/v8.0.2/lib/puma/cluster.rb:342`). In `packages/rackup/lib/cluster.ts`, `stop()` (`:363`) does the whole shutdown itself and returns a promise for it. That differs in three ways:

- An `after_stopped` hook that awaits `cluster.stop()` hangs, because `stop()` waits for that hook at `:373`. `run()` then never resolves.
- A stop that arrives while `restart()` is firing `after_stopped` (`:339`) fires the same hooks again at `:373`, at the same time as the first pass.
- A `stop()` or `restart()` that fails on a signal is written to stderr twice: once by its `Thread`, whose `reportOnException` defaults to true (`packages/ruby-compat/lib/thread.ts`), and once by `handOff` in `run()`.

Simply replacing `this.events` before `restart()` fires the hooks is not a fix for the second point: `stop()` would then finish, and `cluster-master.ts` would exit, while the first pass of hooks is still shutting down a child process.

## Acceptance criteria

- `Cluster#stop` converges on the shape of Puma's `Launcher#stop`: it requests the stop and does not wait for the `after_stopped` hooks, so an `after_stopped` hook that calls and awaits `cluster.stop()` does not hang.
- A stop during a restart's `after_stopped` hooks runs each hook once, and `run()` resolves only after those hooks finish.
- A `stop()` or `restart()` that fails on a signal is reported to stderr once.
- `packages/rackup/test/cluster.trails.test.ts` covers each of the three, and each test fails without its fix.
