---
rfc: "0444-sidekiq"
title: "sidekiq"
status: backlog
created: 2026-12-26
updated: 2026-12-26
owner: "@deanmarano"
packages:
  - "sidekiq"
clusters:
  - "packages"
---

# RFC 0444 — sidekiq

The standing backlog for `sidekiq`: work worth doing that no RFC has taken up yet.

A backlog RFC never closes and never feeds the ready queue. Its stories are
spawned by hand, one at a time, with "Spawn worker" on trailmap's story page.
When a story here grows into a body of work, rehome it into an RFC of its own (`pnpm tasks rehome <id> --to <rfc>`).

This package lives in its own repository, `blazetrailsdev/sidekiq` (LGPL-3.0), and never in trails. ringo routes this RFC there through `STORY_REPOS`.
