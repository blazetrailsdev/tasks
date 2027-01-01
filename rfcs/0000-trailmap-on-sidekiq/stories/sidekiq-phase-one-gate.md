---
title: "Sidekiq has proven itself beside Solid Queue for 14 days"
status: draft
updated: 2027-01-01
rfc: "0000-trailmap-on-sidekiq"
cluster: gate
packages: ["sidekiq"]
deps: ["shared-redis-is-linked-and-both-workers-run"]
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

**Repo:** trailmap (`docs/`). This is a measurement, not a feature.

## Context

Phase 2 removes Solid Queue, so it waits for the eight conditions in the RFC, "The gate between the phases". Conditions 1, 2 and 3 come from the queue checks. 4, 5 and 6 are drills run by hand. 7 comes from the worker's memory in the Web UI. 8 comes from the backlog.

## Acceptance criteria

- [ ] A document gives the 14 days, the number for each condition, and the command or page it came from.
- [ ] Every check that ran twice, late or not at all is listed with its cause.
- [ ] The drills are described so that someone else can repeat them, with the time of each.
- [ ] Every miss is listed with what was done about it, following the RFC's table for that condition.
- [ ] The operator has recorded in the RFC's changelog that phase 2 may start.

## Definition of done

A list of passing tests does not close this story. Neither does a shorter period with a reason.
