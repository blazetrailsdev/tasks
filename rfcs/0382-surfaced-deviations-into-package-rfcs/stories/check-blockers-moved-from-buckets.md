---
title: "Check the blockers of the 38 stories moved from the surfaced-deviations RFCs"
status: done
updated: 2026-12-14
rfc: "0382-surfaced-deviations-into-package-rfcs"
cluster: migration
packages: []
deps: []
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

The 38 blocked stories in 0141, 0142, 0154, 0158 and 0189 moved to 11 package RFCs on 2026-12-14 without a check of their blockers. They are the `rehome:` commits of that day whose reason is "RFC 0382: blocked stories move to their package RFC". This does not wait on anything in 0123.

## Acceptance criteria

- [ ] The list is read from the live database first, and every story on it is accounted for in the PR.
- [ ] Each `blocked-by` is checked against current code, pull requests and rulings.
- [ ] A finished or obsolete story is closed with a reason.
- [ ] A story whose blocker has cleared is marked `ready` only where it now lives. If it should enter the queue, it is moved to a best-fit active RFC first. Otherwise it is listed for a hand spawn.
- [ ] A blocker that still holds but is described wrongly gets a corrected note, through the CLI.
- [ ] Stories that wait on an owner or operator decision are added to `rulings.md` in this RFC, grouped by the decision they need.
