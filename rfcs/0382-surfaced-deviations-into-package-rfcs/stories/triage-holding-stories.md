---
title: "Check the blockers and tag the stories in 0123"
status: draft
updated: 2026-12-14
rfc: "0382-surfaced-deviations-into-package-rfcs"
cluster: migration
packages: []
deps: [tasks-cli-refuses-blocked-holding-rfc]
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`0123-blocked-convergence-holding` had 162 open stories on 2026-12-14: 130 blocked, 25 ready and 7 draft. 101 have no `packages:`.

The 38 blocked stories from the five buckets moved that day without a check of their blockers, so they are checked here too. They are the `rehome:` commits of 2026-12-14 whose reason is "RFC 0382: blocked stories move to their package RFC".

About 71 of the 130 have a blocker note that mentions an owner or operator decision. Other notes look stale: `packages-actionpack-rolls-up-compare-keys` and `solid-queue-solid-cable-compare-data` wait on a nightly sync from 2026-11-07.

## Acceptance criteria

- [ ] The list is read again from the live database first.
- [ ] Each `blocked-by` is checked. A finished or obsolete story is closed with a reason. One whose blocker has cleared is marked `ready` and goes to an active RFC, or is noted for a hand spawn.
- [ ] Stories that wait on an owner or operator decision are listed in the PR, grouped by the decision they need.
- [ ] Every story for a package RFC has that package first in `packages:`, in one PR against the tasks repo. The package is the one whose code changes.
- [ ] Existing tags are checked too. Some trailmap stories are tagged with the trails package they use: `move-the-work-queues-into-the-database` says `activerecord`.
- [ ] The PR lists every story that does not go to a package RFC, with its destination: trailmap and ringo work to `0136-trailmap`, `scripts` work as open question 2 decides, and ready stories to a best-fit active RFC where one exists.
- [ ] Any package a source README lacks is added to its `packages:` in the same PR, so `pnpm validate` passes.
- [ ] No DB-owned field is edited by hand. Status and blocker changes go through the CLI.
