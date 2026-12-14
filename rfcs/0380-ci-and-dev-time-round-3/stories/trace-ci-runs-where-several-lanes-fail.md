---
title: "Trace the CI runs where several lanes fail at once"
status: in-progress
updated: 2026-12-14
rfc: "0380-ci-and-dev-time-round-3"
cluster: failure-rate
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11411
claim: "2026-12-13T23:33:14Z"
assignee: "non-opt-in-label-starts-no-ci-run"
blocked-by: null
closed-reason: null
---

## Context

PRs with any failed CI run take about 1.5–2.4h to merge, against about 0.6h for
the rest. In the sample since Nov 23, the largest group of failed runs is the
one where several lanes fail together: 32 of 87. The audit did not trace them.
Another 8–11 are build errors, where one type error fails every job that
builds. The comparison job was the only failing area in 24.

A shared cause is likely in many of these runs, but that is a guess: a type
error, a broken import, a red `main` merged into the PR, or a runner fault would
each look the same from the job list.

## Acceptance criteria

- [ ] Take every failed PR run over two recent weeks, or a random sample of at
      least 80, and give each one root cause from its logs. Report the counts.
- [ ] For each cause with 5 or more runs, say whether a local check would have
      caught it, which one, and how long that check takes.
- [ ] Ship the cheapest change that removes the largest cause, or file it. File
      a story for each other cause with 5 or more runs.
- [ ] Causes that are flakes go to RFC 0061 with the run ids.

## Definition of done

A list of failing jobs is not a root cause.
