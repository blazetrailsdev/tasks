---
title: "The five surfaced-deviations RFCs and 0123 reach closed"
status: done
updated: 2026-12-14
rfc: "0382-surfaced-deviations-into-package-rfcs"
cluster: migration
packages: []
deps:
  [
    triage-ruby-compat-remaining-drafts,
    triage-trailties-remaining-drafts,
    triage-activerecord-actionpack-activesupport-remaining-drafts,
    rehome-holding-stories,
  ]
deps-rfc: []
est-loc: 0
priority: null
pr: tasks#433
claim: "2026-12-14T22:51:14Z"
assignee: "check-blockers-moved-from-buckets"
blocked-by: null
closed-reason: null
---

## Context

With the drafts and blocked stories gone, 0141, 0142, 0154, 0158 and 0189 hold only ready and in-flight stories, and 0123 holds at most a ready story that was claimable when the rest moved. An RFC closes itself when its last story is done or closed, or when `rehome` empties it.

## Acceptance criteria

- [ ] Any story still blocked in one of the five, whenever it became blocked, is tagged with the package whose code changes and moved to that package RFC.
- [ ] All five RFCs and `0123-blocked-convergence-holding` are `closed`, in the database and in their READMEs.
- [ ] No open story elsewhere has a `deps-rfc` on one of the six that its closing would satisfy too early.
