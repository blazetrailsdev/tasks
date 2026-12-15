---
title: "Tag the stories in 0123 and choose their destinations"
status: done
updated: 2026-12-14
rfc: "0382-surfaced-deviations-into-package-rfcs"
cluster: migration
packages: []
deps: [tasks-cli-refuses-blocked-holding-rfc]
deps-rfc: []
est-loc: 150
priority: null
pr: tasks#433
claim: "2026-12-14T22:51:14Z"
assignee: "check-blockers-moved-from-buckets"
blocked-by: null
closed-reason: null
---

## Context

`0123-blocked-convergence-holding` had 162 open stories on 2026-12-14: 130 blocked, 25 ready and 7 draft. 101 have no `packages:`. This story only decides where each one goes. Blockers are checked after the move, by the `check-blockers-*` stories.

## Acceptance criteria

- [ ] The list is read again from the live database first.
- [ ] Every story for a package RFC has that package first in `packages:`, in one PR against the tasks repo. The package is the one whose code changes.
- [ ] Existing tags are checked too. Some trailmap stories are tagged with the trails package they use: `move-the-work-queues-into-the-database` says `activerecord`.
- [ ] The PR lists every story that does not go to a package RFC, with its destination: trailmap and ringo work to `0136-trailmap`, `scripts` work as open question 2 decides, and ready stories to a best-fit active RFC where one exists.
- [ ] Any package 0123's README lacks is added to its `packages:` in the same PR, so `pnpm validate` passes.
- [ ] No status changes. A blocker that is seen to have cleared is noted in the PR and left for the `check-blockers-*` stories, because a story marked `ready` in 0123 enters the queue there and then cannot move.
