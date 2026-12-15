---
title: "Check the blockers of the trailmap and ringo stories moved from 0123"
status: done
updated: 2026-12-14
rfc: "0382-surfaced-deviations-into-package-rfcs"
cluster: migration
packages: []
deps: [rehome-holding-stories]
deps-rfc: []
est-loc: 60
priority: null
pr: tasks#433
claim: "2026-12-14T22:51:14Z"
assignee: "check-blockers-moved-from-buckets"
blocked-by: null
closed-reason: null
---

## Context

About 27 of the 130 blocked stories in 0123 on 2026-12-14 are trailmap or ringo work. They are the blocked stories that `rehome-holding-stories` moved to `0136-trailmap`. Several notes look stale: `packages-actionpack-rolls-up-compare-keys` and `solid-queue-solid-cable-compare-data` wait on a nightly sync from 2026-11-07.

0136 is active, so a story marked `ready` there can be claimed at once.

## Acceptance criteria

- [ ] The list is read from the live database first, and every story on it is accounted for in the PR.
- [ ] Each `blocked-by` is checked against current code, pull requests and rulings.
- [ ] A finished or obsolete story is closed with a reason.
- [ ] A story whose blocker has cleared is marked `ready` only where it now lives. If it should enter the queue, it is moved to a best-fit active RFC first. Otherwise it is listed for a hand spawn.
- [ ] A blocker that still holds but is described wrongly gets a corrected note, through the CLI.
- [ ] Stories that wait on an owner or operator decision are added to `rulings.md` in this RFC, grouped by the decision they need.
