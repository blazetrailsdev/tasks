---
title: "A tasks sync finishes before a deploy stops its worker"
status: done
updated: 2026-12-27
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trailmap#303
claim: "2026-12-27T21:58:10Z"
assignee: "tasks-sync-survives-a-deploy"
blocked-by: null
closed-reason: null
---

## Context

On 2026-12-26 a trailmap deploy overlapped the 15:00 `TasksSyncJob`. The old worker was told to stop at 15:00:18, ran out of its 5 s at 15:00:23 and released the job. The new worker ran the same job again, and its `tasks ingest` failed on `/home/dean/github/blazetrailsdev/tasks/.git/index.lock`. Nothing was lost, but every merge to trailmap deploys, so it can happen again, and a sync cut off between its commit and its push leaves the commit unpushed until a later run.

- `config/queue.yml` and the app's config set no shutdown timeout, so `SolidQueue.shutdownTimeout` is its default 5 s (`@blazetrails/solid-queue`, `solid-queue.ts`). The sync took about 20 s that day.
- Dokku kills a container 30 s after asking it to stop, unless its stop timeout is raised too.
- `app/jobs/tasks-sync-job.ts` holds trailmap's own checkout lock, but agents and ringo use the same checkout without it, so a busy `index.lock` can also happen with no deploy.

## Acceptance criteria

- [ ] A worker told to stop during a tasks sync finishes it first. The Solid Queue shutdown timeout and dokku's stop timeout both allow for the longest normal sync, and docs/deploy.md names them.
- [ ] A sync that meets a held `index.lock` retries for a short time before it fails. A test covers a lock that is released and one that is not.
- [ ] The Rails twin's Solid Queue config has the same shutdown timeout.
