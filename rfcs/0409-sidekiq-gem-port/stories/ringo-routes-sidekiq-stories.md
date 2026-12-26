---
title: "Route this RFC to the Sidekiq repository in ringo and trailmap"
status: blocked
updated: 2026-12-26
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-setup
packages: [sidekiq]
deps:
  [
    sidekiq-repo-and-license,
    ringo-supports-a-second-gated-repository,
    trailmap-lists-the-sidekiq-repository,
  ]
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: "Route, tracked repo, webhook, FLEET_REPO_PATHS and hub seed are live and sidekiq#1 is linked. Waiting on: tasks#476 (RFCs 0444 and 0445) for CI_FIXER_REPOS, CI_FAILURES_RFCS and the backlog route; and sidekiq#1 merging, because the trial story needs scripts/start-worktree.sh on Sidekiq's main."
closed-reason: null
---

## Context

**This must be done before any code story here is claimable.** On 2026-12-22 `STORY_REPOS` holds only `0136-trailmap=blazetrailsdev/trailmap`. Every RFC it does not list goes to trails, where the first worker would commit LGPL code to an MIT repository.

Every code story in this RFC therefore depends on this one, directly or through another.

## Acceptance criteria

- [ ] ringo's `STORY_REPOS` maps this RFC's final number to the repository, and keeps the 0136 entry.
- [ ] `REPO_PATHS` and `TRACKED_REPOS` include it, its checkout is mounted into the container, and the GitHub webhook is installed.
- [ ] `CI_FIXER_REPOS` lists trails **and** Sidekiq. Setting the variable replaces its default, so naming Sidekiq alone would switch trails off.
- [ ] trailmap's `FLEET_REPO_PATHS` includes it, and the hub is re-seeded.
- [ ] `CI_FAILURES_RFCS` maps the repository to `0445-sidekiq-ci-failures`, and `STORY_REPOS` routes 0445 there. Without both, ringo files no fixer.
- [ ] A `sidekiq` backlog RFC (0444) exists for post-merge findings, and is routed too. `package-backlogs.mjs` reads only trails' `packages/`, so it will not create one.
- [ ] Proof: a trial story spawns a worker whose worktree is in the Sidekiq repository. Its PR is linked, reviewed, and marked done as `sidekiq#N` when it merges.
