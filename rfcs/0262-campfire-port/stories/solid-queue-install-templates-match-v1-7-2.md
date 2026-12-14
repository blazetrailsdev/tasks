---
title: "solid-queue: install templates match the gem's queue.yml and recurring.yml"
status: in-progress
updated: 2026-12-14
rfc: "0262-campfire-port"
cluster: null
packages: ["solid-queue"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11441
claim: "2026-12-14T18:56:04Z"
assignee: "electron-writebook-serves-assets-through-vite"
blocked-by: null
closed-reason: null
---

## Context

solid-queue's install templates differ from the gem's
(`vendor/solid_queue/v1.7.2/lib/generators/solid_queue/install/templates/config/`):

- `queue.yml.tt` has worker `polling_interval: 0.1`; the gem has `1`.
- `recurring.yml.tt` is comments only. The gem schedules `clear_solid_queue_finished_jobs` in
  production: `SolidQueue::Job.clear_finished_in_batches(sleep_between_batches: 0.3)`, every hour at
  minute 12. A generated app therefore never clears finished jobs.

A trails recurring `command` is the path of a module whose default export runs
(`packages/solid-queue/lib/recurring-job.ts`), so the template also has to generate that module.
`examples/chat/config/recurring.yml` and `examples/chat/lib/tasks/clear-solid-queue-finished-jobs.ts`
(trails#11390) are a working instance.

## Acceptance criteria

- Both templates in `packages/solid-queue/lib/generators/solid-queue/install/templates/config/` match
  the gem's, and the installed app runs the cleanup task in production.
- The install generator test covers the recurring entry.
