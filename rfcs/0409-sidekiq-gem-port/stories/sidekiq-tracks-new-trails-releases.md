---
title: "Test each new trails release against the Sidekiq repository"
status: done
updated: 2026-12-27
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-setup
packages: [sidekiq]
deps: [sidekiq-ci-workflow]
deps-rfc: []
est-loc: 200
priority: null
pr: sidekiq#1
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trailmap gets a bump PR from ringo's release script for each trails release. Nothing would do that here, so the pinned version would go stale, and a trails or parity change that breaks this repository would surface months later.

Trails' own CI cannot run this check, because no Sidekiq code may enter trails.

## Acceptance criteria

- [ ] A scheduled workflow finds a new `@blazetrails/*` release and opens one PR that bumps every package together. The full CI runs on it.
- [ ] A PR whose parity numbers change without a source change lists the differences in its body.
- [ ] A failure caused by trails becomes a trails or parity story. It is not worked around here.
