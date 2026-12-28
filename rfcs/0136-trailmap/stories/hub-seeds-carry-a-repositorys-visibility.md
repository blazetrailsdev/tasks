---
title: "The hub's seeds say which repositories are private"
status: draft
updated: 2026-12-28
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`db/seeds.ts` lists `sidekiq` with no visibility, so the hub holds it as `public`, though the GitHub repository is private. Nothing enforces visibility yet; `enforce-repository-visibility-against-a-viewer` will, and would then treat Sidekiq as everyone's.

## Acceptance criteria

- [ ] The seeds, and the Rails twin's, can give a repository's visibility, and Sidekiq's is `private` until its repository is made public.
- [ ] Re-seeding corrects a hub that already holds the row, with a test on each side.
- [ ] Sidekiq still appears wherever it does today.
