---
title: "Measure running the tests of a change's dependents locally"
status: closed
updated: 2026-12-14
rfc: "0380-ci-and-dev-time-round-3"
cluster: null
packages: ["scripts"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: "2026-12-14T01:13:21Z"
assignee: "changed-code-runs-the-tests-of-its-dependents"
blocked-by: null
closed-reason: "Measured, not worth shipping. Over the 25 listed runs, the static import closure of the changed files selects a median of 2,528 of about 4,000 test files (range 21 to 3,808). 22 runs name failing test files; the closure holds all of them in 18, some in 2, none in 2 (adapter-only lanes). A 60-file sample ran in 134s with 4 workers, about 2.2s a file, so the median selection takes about 1.5 hours. Cutting the closure at depth 1 (median 101 files) catches all the failures in about 9 of 22; depth 2 (median 1,197 files, about 45 minutes) in about 15 of 22."
---

## Context

The trace on trails#11411 gave each of 120 randomly sampled failed CI runs (of the 476 failed PR runs from Nov 29 to Dec 12) one root cause from its logs. In 25 of them the root cause was a behaviour change that a test outside the files checked before the push caught. In some the test is in another package: one change to what a backtrace prints broke activejob, actionview, actionpack and activerecord tests at once (47849913850), and one change to the autoload tables broke every chat test file it loads (48808056698). The repo tells agents to run only the files they touched, which cannot find these.

`scripts/ci/unit-packages.mjs` already computes the reverse closure for CI. Nothing offers it, or a file-level version of it, locally. No time is known: there is no such command to time.

Runs: 46272325465 46344847492 46796900927 46922672525 46962282952 46976852515 47045084639 47465324112 47483135778 47601136374 47849913850 47862957896 47892054032 47907503999 48099906223 48146338568 48166592129 48230302927 48395257105 48698080340 48808056698 48850298327 48889128502 48892099685 48974520228

## Acceptance criteria

- [ ] For these runs, measure how many a file-level import selection (`vitest related`, or the scc-map) would have caught, how many files it selects at the median, and how long they take.
- [ ] If the median is a few minutes or less, ship it as one command with a limit on workers, so that parallel agents do not saturate the host. If not, close this with the numbers.
