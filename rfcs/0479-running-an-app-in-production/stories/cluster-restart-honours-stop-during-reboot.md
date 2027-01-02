---
title: "A stop during a cluster restart leaves no worker running"
status: in-progress
updated: 2027-01-02
rfc: "0479-running-an-app-in-production"
cluster: server
packages: ["rackup"]
deps: ["rackup-cluster-worker-shutdown-timeout"]
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12223
claim: "2027-01-02T17:11:32Z"
assignee: "cluster-restart-honours-stop-during-reboot"
blocked-by: null
closed-reason: null
---

## Context

`packages/rackup/lib/cluster.ts` `Cluster#restart` (after trails#11235) checks `this.stopping` after stopping workers and after `fireBeforeRestart`, but not after `fireAfterStopped`, the config-file reload (`dsl.loadFrom`) or `boot()`'s plugin awaits (`plugins.create`, `fireStarts`). A TERM/INT handled by `stop()` in any of those awaits completes the stop with nothing to stop, and `restart` then forks workers and plugin background threads that nothing will ever stop. Puma does not have this window: `Launcher#restart!` execs right after `before_restart`. Raised in the trails#11235 review.

## Acceptance criteria

- `restart` abandons the reboot when `stopping` becomes true at any await after the workers stop, and no worker or `#background` thread outlives `stop()`.
- A test in `packages/rackup/test/cluster.trails.test.ts` calls `cluster.stop()` from an `afterStopped` hook and from a plugin `start` during the reboot, and asserts `cluster.workers` is empty after the restart resolves.

## Re-checked 2026-12-30

Against trails `b4a4ce85df`. Where this note and the text above disagree, this note is current.

Read: `restart` checks `stopping` after the workers stop and after `fireBeforeRestart` (`packages/rackup/lib/cluster.ts:256`, `:259`), and nowhere after that.

It follows `rackup-cluster-worker-shutdown-timeout`, which changes how `restart` and `stop` wait for workers.
