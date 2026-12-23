---
title: "trailmap: the stats sync reads a list of repositories"
status: draft
updated: 2026-12-23
rfc: "0136-trailmap"
cluster: null
packages: [activerecord]
deps: [trailmap-stats-tables-carry-a-repository]
deps-rfc: []
est-loc: 450
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`lib/stats-sync/sync.ts` has `const REPO = "blazetrailsdev/trails"`, used by every `gh` call. The call throttle and the run deadline are shared by the whole run.

## Acceptance criteria

- [ ] The repositories come from configuration and default to trails alone. Every query and write takes the repository as an argument.
- [ ] Each repository has its own progress and its own batch cap, so a trails backlog cannot starve a small repository, or the reverse. The rate limit stays global.
- [ ] An error in one repository is reported and does not stop the others.
- [ ] A test syncs two repositories that share PR numbers and package names, and neither changes the other's rows.
