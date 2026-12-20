---
title: "trailmap: a file lock on the TASKS_DIR checkout shared by web and job processes"
status: in-progress
updated: 2026-12-20
rfc: "0393-ringo-tasks-via-trailmap"
cluster: trailmap-api-gaps
packages: []
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trailmap#284
claim: "2026-12-20T02:23:48Z"
assignee: "trailmap-checkout-lock-across-processes"
blocked-by: null
closed-reason: null
---

## Context

`withCheckoutLock` (`app/models/rfc-status.ts:99`) serializes markdown acts
with an in-process promise chain. The tasks CLI takes no lock on the checkout.
`trailmap-runs-tasks-sync` and `trailmap-serves-tasks-new-via-cli` add jobs and
CLI runs, some in the jobs process, that must not interleave with
`rfc-status`'s commit and push.

## Acceptance criteria

- [ ] A file lock (e.g. `flock` on `<git common dir>/trailmap-checkout.lock`)
      that blocks with a timeout, used by `withCheckoutLock` and by every CLI run
      against `TASKS_DIR`.
- [ ] A test with two processes shows that the second waits and does not
      interleave.
- [ ] The in-process chain stays, so same-process callers queue without
      spinning.
