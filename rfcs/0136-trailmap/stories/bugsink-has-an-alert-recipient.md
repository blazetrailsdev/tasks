---
title: "Bugsink alerts someone when a trailmap job fails"
status: draft
updated: 2026-12-28
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trailmap#306 stopped mailing a failed `TasksSyncJob` (`isFailureMailed = false`, `app/jobs/tasks-sync-job.ts`), so its only report is the Bugsink event. It merged with the operator decision still open: Bugsink had no recipient when last checked on 2026-12-28 (0 members on the `trailmap` project, 0 messaging services, no mail settings on the app). Until one exists, a failed sync is seen only by someone who opens Bugsink or reads the worker log.

`docs/deploy.md`, "Error reporting", has the setup steps and says that nobody is alerted today. Bugsink alerts on a new, regressed or unmuted issue, not on every event.

This is an operator step on the Bugsink instance, with a small docs change after it. It needs the operator to choose the channel, or to say that no alert is wanted.

## Acceptance criteria

- [ ] The `trailmap` project has a messaging service, or a member plus working mail settings, and a test alert arrived. Or the operator has declined, and `docs/deploy.md` records that.
- [ ] `docs/deploy.md` ("Error reporting" and the `TasksSyncJob` bullet) no longer says that nobody is alerted, if that has changed.
