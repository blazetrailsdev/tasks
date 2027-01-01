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
  - "sidekiq-setup"
related-rfcs:
  - "0409-sidekiq-gem-port"
  - "0445-sidekiq-ci-failures"
---

# RFC 0444 — sidekiq

The standing backlog for `sidekiq`: work worth doing that no RFC has taken up yet.

A backlog RFC never closes and never feeds the ready queue. Its stories are
spawned by hand, one at a time, with "Spawn worker" on trailmap's story page.
When a story here grows into a body of work, rehome it into an RFC of its own (`pnpm tasks rehome <id> --to <rfc>`).

This package lives in its own repository, `blazetrailsdev/sidekiq` (LGPL-3.0), and its code never goes in trails.
ringo refuses to spawn a story from here until its `STORY_REPOS` routes 0444 to that repository, which `ringo-routes-sidekiq-stories` (RFC 0409) tracks.

What belongs elsewhere:

- The port itself, while it is open: RFC 0409.
- A red `main` in the Sidekiq repository: RFC 0445.
- A parity bug found through Sidekiq: the parity backlog, RFC 0332, with a reproduction that contains no Sidekiq code.
