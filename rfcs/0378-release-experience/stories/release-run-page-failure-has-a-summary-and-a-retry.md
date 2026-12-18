---
title: "release-run-page-failure-has-a-summary-and-a-retry"
status: done
updated: 2026-12-18
rfc: "0378-release-experience"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 80
pr: trailmap#279
claim: "2026-12-18T18:30:15Z"
assignee: "release-run-page-renders-terminal-output-cleanly"
blocked-by: null
closed-reason: null
---

**Repo:** trailmap, and its `rails/` twin, plus btwebooks for the retry endpoint.

## Context

alpha0.14 failed twice before it shipped: at Commit (16:16) and at Push (16:36). Each time:

- The header said only "failed". The cause was one line ("staged: this commit changes the input of a generated file…") buried in a stack trace inside one step's log.
- There was no Retry. The operator went back to /releases, opened New release, and the dialog offered the same version with no mention of the failed run.
- Every run of a version shares one URL (`/releases/0.1.0-alpha0.14`). A failed run has no address of its own, and "Recent runs" links each run of a version to the same page.
- ringo deleted the release worktree on exit, so a failure could not be inspected afterwards.
- The run's `logFile` is the whole tmux pane's history: 587k lines, starting long before the run.

## Acceptance criteria

- A failed run's header reads "failed at <Step> · <first error line>", using `::release-error` when present, else the last non-stack-trace line of the failed step.
- A failed run offers "Retry v<version>", which starts a new run of the same version. The dialog, if shown, says "retrying (previous run failed at <Step>)".
- Each run has its own URL (by run id), and the version URL shows the latest run with links to earlier ones.
- ringo keeps a failed run's worktree for 24 hours and says where it is.
- ringo's run log starts at the run's first marker, not at the pane's history.
