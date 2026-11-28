---
title: "Active Record MariaDB Tests (2) failing on main @5d953e9c"
status: in-progress
updated: 2026-11-28
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 0
pr: trails#10879
claim: "2026-11-28T18:34:52Z"
assignee: "red-5d953e9c"
blocked-by: null
closed-reason: null
---

## Context

CI is red on `main` of `blazetrailsdev/trails`. This story exists to get it green again.

### The failure

- Repo: `blazetrailsdev/trails`
- Branch: `main`
- Failing commit: `5d953e9c5e01a9ae98e625fe4c57c791e8fd12b7`
- Red since: 2026-11-28T18:33:57Z
- Failing checks:
  - `Active Record MariaDB Tests (2)` — <https://github.com/blazetrailsdev/trails/actions/runs/46175887574/job/141074397688>
- Latest run: <https://github.com/blazetrailsdev/trails/actions/runs/46175887574/job/141074397688>

### Start by reading the actual logs

Don't guess at the cause from the check names. Pull the failing
output first:

```bash
gh run list --repo blazetrailsdev/trails --branch main --limit 10
gh run view <run-id> --repo blazetrailsdev/trails --log-failed
git log -1 5d953e9c5e01a9ae98e625fe4c57c791e8fd12b7        # what landed
git show 5d953e9c5e01a9ae98e625fe4c57c791e8fd12b7 --stat   # and what it touched
```

Then reproduce the failure locally before you change anything, so you
can tell a real fix from a hopeful one.

## Acceptance criteria

- The root cause of the red is identified and stated in the PR body —
  not just "tests pass now".
- Every check listed above passes on the PR.
- No new skips, `.skip`/`xit`, `@ts-expect-error`, `eslint-disable`, or
  known-failure baseline entries are added to make a check pass. Silencing
  a check is not fixing it.
- Fix forward: the broken work is carried to completion. Do NOT revert
  the offending commit unless you have established that finishing it is
  genuinely not possible, and say so explicitly in the PR if you do.

## Definition of done

- Keep working until a build is actually green. A red build is not
  done, no matter how plausible the fix looks — push, wait for CI, read
  the result, and iterate. If the fix uncovers a second failure, fix that
  too; the job ends at green, not at "the original error is gone".
- This is priority 0: it blocks every other agent, because the spawn
  loop pauses while main is red. Don't pick up adjacent cleanup, don't
  refactor, don't widen scope. Smallest change that makes CI green and
  leaves the intended behavior intact.
- A flake is a code break. A test that fails on a timing race, a
  boundary, ordering or load is a bug in the test or the code: fix it so
  it cannot fail that way, and ship it as a PR. "Passes locally" and
  "unchanged test" are not resolutions, and filing a story instead of
  fixing it is not done.
- Only if the red is pure infrastructure (runner died, apt/registry
  outage, expired credential, GitHub outage) AND a rerun of the failed
  jobs comes back green, resolve it with the `ci-resolved` skill so the
  spawn loop un-pauses, and record what you found. Never stop while the
  red is unexplained.

## Verification

- Green run on the PR for each failing check above, then a green run on
  `main` after merge.
