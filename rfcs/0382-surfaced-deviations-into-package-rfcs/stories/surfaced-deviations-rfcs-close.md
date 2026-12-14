---
title: "The five surfaced-deviations RFCs reach closed"
status: ready
updated: 2026-12-14
rfc: "0382-surfaced-deviations-into-package-rfcs"
cluster: migration
packages: []
deps:
  [
    triage-ruby-compat-remaining-drafts,
    triage-trailties-remaining-drafts,
    triage-activerecord-actionpack-activesupport-remaining-drafts,
  ]
deps-rfc: []
est-loc: 0
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

With the drafts gone, 0141, 0142, 0154, 0158 and 0189 hold only ready and blocked stories. An RFC closes itself when its last story is done or closed, or when `rehome` empties it.

## Acceptance criteria

- [ ] Blocked stories left when a bucket has nothing else are handled as open question 3 decides.
- [ ] All five RFCs are `closed`, in the database and in their READMEs.
- [ ] No open story elsewhere has a `deps-rfc` on one of the five that its closing would satisfy too early.
