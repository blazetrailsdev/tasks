---
title: "release-pages-show-where-the-time-went"
status: done
updated: 2026-12-18
rfc: "0378-release-experience"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 120
pr: trailmap#279
claim: "2026-12-18T18:30:15Z"
assignee: "release-run-page-renders-terminal-output-cleanly"
blocked-by: null
closed-reason: null
---

**Repo:** trailmap, and its `rails/` twin.

## Context

alpha0.14 took 2h27m from start (16:40 UTC) to merge (19:07), plus about 10 minutes to publish. That included three attempts, four npm approvals, two rc publishes of about 9 minutes each, and a hand-fixed red check. The pages show none of this:

- The run page's elapsed time reads "149m 36s".
- No step shows its own duration.
- On /releases, "Recent runs" and the versions table repeat each release, and the run list doesn't say why a run failed. For example, alpha0.11 appears twice in runs and once in the table.
- The index never says whether a release is due: commits since the last tag, `main`'s CI, a run in flight.
- The run page's "85 packages" panel, added after the merge, is plain text: no version, no npm link, and no sign of which packages are new. It could be the operator's check that the publish landed.

## Acceptance criteria

- Durations of an hour or more read as "2h 29m".
- Each finished step shows its duration, and a waiting-on-you step shows how long it waited.
- Every run in "Recent runs" shows its total duration and, if it failed, "failed at <Step>".
- /releases shows a one-line "next release" summary: commits since the last tag, `main` CI (with its last completed result), and any run in flight.
- The run page's "85 packages" panel links each chip to the package on npm at the release's version, and marks the packages published for the first time in this release.
