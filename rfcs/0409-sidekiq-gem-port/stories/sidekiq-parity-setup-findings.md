---
title: "File what the setup taught us about parity, and fix what blocks the port"
status: blocked
updated: 2026-12-30
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-setup
packages: [sidekiq]
deps: [sidekiq-ci-workflow]
deps-rfc: []
est-loc: 100
priority: null
pr: null
claim: "2026-12-27T20:58:06Z"
assignee: "sidekiq-load-benchmark"
blocked-by: "Needs, from trails: include-and-extend-from-ruby-compat-are-recorded, call-args-padding-resolves-a-callee-in-an-installed-package and parity-readme-covers-what-the-first-outside-port-needed merged, a trails release and the version bump here. Also trails' own hook timings. The generated-members fix is no longer needed: sidekiq#13 respelled those methods."
closed-reason: null
---

## Context

This is the first real use of parity outside trails, and one purpose of the separate repository is to improve it (operator, 2026-12-22). Findings are cheapest to act on now, before about 18,000 lines depend on the setup, so the first port story depends on this one.

## Acceptance criteria

- [ ] Each finding is a concrete story in the `parity` backlog RFC, with a reproduction that contains no Sidekiq code. "Look into X" is not a story.
- [ ] These questions are answered in the PR, each with a number or a story id: what had to be copied from trails; which config rows were needed only because an engine default assumes trails; which gates report nothing or a wrong count here; how long the pre-commit hook, the pre-push hook and the CI job take beside trails' for a package of similar size.
- [ ] Each finding that would make this port's numbers wrong is fixed in trails and released, and the version here is bumped, before this story is done.
- [ ] The "using parity in another repository" section of parity's README is corrected by a trails PR where it was wrong or incomplete.

## Notes

Hook timings, 2026-12-30, the figure sidekiq#7 left out. One local variable was renamed in one file, in trails' `packages/rack` (51 files, 9,013 lines, `edea51bc1d`) and in the Sidekiq port (57 files, 10,580 lines, `96eb457`). Medians of 4 warm rounds a side, taken by turns on one 24-core machine in use, at load averages of 18 to 66. The pre-push row has 3 rounds for trails.

| Step                                    | trails, `rack`      | Sidekiq           |
| --------------------------------------- | ------------------- | ----------------- |
| pre-commit                              | 7.3 s (4.8 to 13.8) | 7.6 s (6.3 to 12) |
| `parity changed`, needed before a push  | 67 s (63 to 133)    | 36 s (34 to 37)   |
| pre-push hook, without the push itself  | 4 s (3 to 16)       | 1 s (1 to 2)      |
| First run in a new worktree: pre-commit | 14 s                | 19 s              |
| First run in a new worktree: `changed`  | 144 s               | 53 s              |

The first runs are one sample each, with both repositories running at once. The slowest trails figures come from one round at a load of 32 to 66.
