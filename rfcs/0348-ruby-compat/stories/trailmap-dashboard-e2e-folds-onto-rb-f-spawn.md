---
title: "trailmap-dashboard-e2e-folds-onto-rb-f-spawn"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: trailmap work, not ruby-compat"
---

## Context

trails#11313 gave ruby-compat a way to start a child without waiting for it: `rbFSpawn(env, command, ...args, { out, err, pgroup })` (`packages/ruby-compat/lib/kernel-fork.ts`, `rb_f_spawn`, `vendor/ruby/v3.3.11/process.c:4808`). It answers a pid, which `Process.kill` (a negative signal reaches the process group) and `await Process.wait(pid)` take.

trailmap's dashboard end-to-end harness still wraps `dashboard-e2e.ts` in `scripts/dashboard-e2e.sh` (`setsid … &` and a `trap` that kills the process group), because a script may not import `node:child_process`. That wrapper was acceptance criterion 2 of `child-process-adapter-cannot-spawn-without-waiting`, and it can only change after trailmap re-vendors a ruby-compat that carries `rbFSpawn`.

## Acceptance criteria

- trailmap re-vendors ruby-compat at or after trails#11313.
- `dashboard-e2e.ts` boots the app and headless Chrome with `rbFSpawn(..., { pgroup: true })`, stops them with `Process.kill("-TERM", pid)`, and waits with `Process.wait`.
- `scripts/dashboard-e2e.sh` is deleted, and the CI step runs the TypeScript directly.
