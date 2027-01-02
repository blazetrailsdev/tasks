---
title: "Reuse one issue for red nightly runs, and close it on the next green run"
status: in-progress
updated: 2027-01-02
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12209
claim: "2027-01-02T10:11:51Z"
assignee: "build-views-strict-locals-render-test-nears-its-timeout"
blocked-by: null
closed-reason: null
---

## Context

A red nightly run of `ci.yml` opens a new GitHub issue each time ("Open an issue for a red nightly", `.github/workflows/ci.yml:3591-3598`). Its body is only the run link, and nothing closes it. On 2026-12-31 eight were open: trails#11407, #11454, #11490, #11508, #11530, #11678, #11708 and #12026. Each of those failures already had a story in this RFC (`red-<sha>`), and all eight stories were done or closed.

`compat-fuzz.yml` ("Open an issue for a red scheduled run") handles this better: it comments on the open issue when there is one. It does not close the issue when a later run is green either, so trails#11849 has stayed open since 2026-12-25 although every scheduled run since has passed.

This is CI tooling with no Rails counterpart.

## Acceptance criteria

- A red nightly comments on the open "Nightly CI failed" issue when there is one, and opens one only when there is none.
- The next green nightly closes that issue with a link to the green run. A cancelled run neither opens nor closes it.
- The scheduled compat-fuzz run closes its own issue in the same way.
- No job that runs repository code gains `issues: write` that it does not already have.
