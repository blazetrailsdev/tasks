---
title: "trailmap: package pages and parity graphs handle packages from more than one repository"
status: in-progress
updated: 2026-12-28
rfc: "0136-trailmap"
cluster: null
packages: [actionpack, actionview]
deps: [trailmap-stats-sync-reads-several-repositories]
deps-rfc: []
est-loc: 400
priority: null
pr: trailmap#305
claim: "2026-12-28T00:52:20Z"
assignee: "trailmap-package-pages-read-their-own-repository"
blocked-by: null
closed-reason: null
---

## Context

`app/controllers/packages-controller.ts` links every file to `TRAILS_BLOB`, and the package views link commits and PRs to `blazetrailsdev/trails`. The package list comes from the newest synced commit, so with two repositories it would show only the one that merged last.

## Acceptance criteria

- [ ] The package list is the union of each repository's newest commit, and `/packages/sidekiq` shows its parity, marks, deviations and skips.
- [ ] File, commit and PR links go to the package's own repository.
- [ ] Totals on the parity graphs keep covering trails alone, so adding Sidekiq does not look like a change in trails' progress. Sidekiq has its own series.
- [ ] The Rails twin renders the same pages.
