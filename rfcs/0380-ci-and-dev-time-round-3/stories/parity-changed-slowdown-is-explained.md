---
title: "Explain and reverse the `parity:changed` slowdown"
status: done
updated: 2026-12-14
rfc: "0380-ci-and-dev-time-round-3"
cluster: failure-rate
packages: [parity, scripts]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11423
claim: "2026-12-14T04:26:04Z"
assignee: "parity-changed-covers-units-outside-packages"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:changed` is the local check for the comparison gates. In agent
session transcripts, commands that run it went from a median of 40s to 76s in
the week of Dec 7, and from 140s to 281s at p90. Use rose from 1.9 to 2.7 runs
per session. The cause was not found. Candidates are more or larger packages per
PR (median PR size rose in the same week), a gate added to the stack, and host
load.

`packages/parity/lib/changed.ts` runs `scripts/ci/scoped-comparison.sh` once per
changed package, one after another. Each run repeats the Ruby extraction with
`API_COMPARE_FORCE=1`, calls `vendor:fetch` four times, and starts a process for
each gate.

Related work, not to be repeated here:

- `parity-check-changed-scopes-in-process` (RFC 0285) replaces this path with a
  one-process runner. This story fixes the current one only where that is cheap.
- `parity-changed-scoped-run-disagrees-with-ci-and-unscoped-gates` (RFC 0127)
  covers false reds. A check that is wrong is skipped just as a slow one is.

## Acceptance criteria

- [ ] Time one fixed package and diff at a commit from before Dec 7 and at
      current `main`, on an idle host, with the `bg-gates.mjs summary` table for
      both. Say how much of the rise is the tool and how much is the PRs.
- [ ] If the tool got slower, name the gate or commit, and fix it or file it.
- [ ] Remove the repeated work between packages in one run where the fix is
      small, starting with the Ruby extraction.
- [ ] The PR body has before and after times for a one-package and a
      three-package diff.
