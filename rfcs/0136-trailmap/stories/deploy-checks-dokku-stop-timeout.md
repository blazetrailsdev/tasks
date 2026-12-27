---
title: "A deploy refuses to run while dokku's stop timeout is below the worker's shutdown timeout"
status: draft
updated: 2026-12-27
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trailmap#303 raised `solidQueue.shutdownTimeout` to 120 s (`config/environments/production.ts`). That is only safe while dokku's `stop-timeout-seconds` for the app is larger. It is a host setting outside the repo, and nothing checks it: #303 merged at 22:27 UTC on 2026-12-27 with it still at dokku's default of 30 s.

With 30 s, a deploy that meets a running job gets the worker killed while it waits. The job stays claimed until a supervisor prunes the dead process, which fails it instead of running it again. That is worse than the 5 s default #303 replaced. The first deploy exposed is the one after #303's, since #303's own deploy stops a worker still on the old timeout.

`scripts/deploy.sh` runs on the host and can read the value: `dokku ps:report trailmap --ps-computed-stop-timeout-seconds`. Ringo's merge deploy does not go through that script yet (`ringo-merge-deploy-runs-deploy-sh`). `docs/deploy.md`, "The Solid Queue worker", has the command that sets it.

## Acceptance criteria

- [ ] `dokku ps:report trailmap --ps-computed-stop-timeout-seconds` answers 150 on the host.
- [ ] `scripts/deploy.sh` refuses to deploy, naming the `dokku ps:set` command, when that value is not larger than the app's `shutdownTimeout`.
- [ ] The check reads `shutdownTimeout` from the repo rather than repeating the number.
