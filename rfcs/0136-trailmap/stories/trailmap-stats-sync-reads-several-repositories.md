---
title: "trailmap: the stats sync reads a list of repositories"
status: done
updated: 2026-12-27
rfc: "0136-trailmap"
cluster: null
packages: [activerecord]
deps: [trailmap-stats-tables-carry-a-repository]
deps-rfc: []
est-loc: 450
priority: null
pr: trailmap#302
claim: "2026-12-27T18:11:32Z"
assignee: "trailmap-stats-sync-reads-several-repositories"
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
- [ ] The missing-data check runs once per repository. `packagesMissingCompareData` (`lib/stats-sync/missing-compare-data.ts`, called by `StatsSyncJob`) takes the newest `package_meta` commit and the compare keys across all repositories, so with two it would only check the one with the higher PR number. A test covers two repositories.
