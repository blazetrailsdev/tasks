---
title: "Measure the scoped comparison job's CI duration after it runs parity comparison"
status: blocked
updated: 2026-12-27
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: "2026-12-26T23:38:54Z"
assignee: "scoped-comparison-job-duration-after-the-command"
blocked-by: "Waits for one successful rails-comparison-scoped run after trails#11883 of paper-trail, dotenv, solid-queue (with chat) or letter-opener, the units with a run before it. None exists as of 2026-12-27 00:01 UTC. The next trails PR that touches only one of them makes one."
closed-reason: null
---

## Context

trails#11883 replaced `scripts/ci/scoped-comparison.sh` with `parity comparison --package <unit>` in the
job `rails-comparison-scoped` (`.github/workflows/ci.yml`, step "Scoped comparison"). The last
criterion of `scoped-ci-job-runs-parity-comparison`, the job's duration on one PR before and after,
could not be met there: that PR touches CI, so its own run took the full job.

Known figures:

- CI before, run 51722224337: 126 s for the job, 41 s in "Scoped comparison".
- CI before, run 51730773812 (`letter-opener`): 196 s for the job, 90 s in "Scoped comparison".
- Local, `letter-opener`, 4 pinned cores, warm parity cache: script 28.2 s and 29.3 s, command 26.3 s
  and 25.9 s.

The job also gained the steps "Parity stats" and "Upload parity stats", about 2 s locally plus the upload.

## Acceptance criteria

- [ ] The duration of the job and of its "Scoped comparison" step is recorded for a successful scoped run after trails#11883, against a run before it for the same unit and the same parity-cache state.
- [ ] If the job is slower, the cause is named and fixed, or filed as its own story.

## Measured 2026-12-26

Every scoped run since trails#11883 (2026-12-26 13:39 UTC) and every one from 2026-12-18 up to it was read. No unit
has a run on both sides, so the comparison this story asks for is not possible yet. All of these runs
restored the parity cache from the last commit on main (`Cache hit for restore-key`).

| run         | side   | units                                               | job   | "Scoped comparison" |
| ----------- | ------ | --------------------------------------------------- | ----- | ------------------- |
| 51985918832 | after  | `pagy`                                              | 144 s | 35 s                |
| 51987369022 | after  | `pagy`                                              | 135 s | 24 s                |
| 51972672929 | after  | `rack-attack`                                       | 130 s | 24 s                |
| 51993774670 | after  | `jwt` and six more                                  | 253 s | 163 s, 23 s a unit  |
| 52009131952 | after  | `pagy`                                              | 129 s | 27 s                |
| 51682107710 | before | `paper-trail`                                       | 127 s | 23 s                |
| 51683032142 | before | `paper-trail`                                       | 120 s | 22 s                |
| 51126263102 | before | `dotenv`                                            | 102 s | 14 s                |
| 51128915895 | before | `dotenv`                                            | 145 s | 16 s                |
| 51349871535 | before | `dotenv`                                            | 98 s  | 15 s                |
| 51719625294 | before | `solid-queue`, `chat`                               | 127 s | 34 s                |
| 51721098865 | before | `solid-queue`, `chat`                               | 123 s | 37 s                |
| 51205270578 | before | `solid-cable`, `solid-cache`, `solid-queue`, `chat` | 231 s | 101 s               |

What is left is one successful scoped run of `paper-trail`, `dotenv`, `solid-queue` or `letter-opener`.
In the runs after, `dead-ports` (9 to 10 s) and `legacy` (5 to 8 s, the whole repository, once per unit) are
among the slowest gates of a small unit.

Read again up to 2026-12-27 00:01 UTC: still no unit has a comparable run on both sides. The newest scoped runs since are
`pagy` (52009131952, above) and `browser-runtime website` (52019207908, 91 s, 1 s in the step). The one earlier
run of `pagy`, trails#11363 with `orm-adapter` on 2026-12-11 (48871385614: 154 s, 55 s; 48871362824: 137 s,
52 s), covers two units and predates the job's parity cache, so it is not the same cache state.
