---
title: "Readiness matches a file to its hosts once, not for every call"
status: in-progress
updated: 2027-01-01
rfc: "0478-app-parity-on-large-apps"
cluster: app-tooling
packages: ["app-parity"]
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: trails#12186
claim: "2027-01-01T21:59:04Z"
assignee: "aasm-callbacks-are-not-model-macros"
blocked-by: null
closed-reason: null
---

## Context

`#hosts` (`packages/app-parity/lib/readiness.ts:512`) matches a file's path against every glob
of `HOSTS`, through `isPathMatch` and `File.fnmatch`, for each call the file makes on `self`.
The answer depends only on the path. Since readiness reads the specs too, this is the largest
cost of a run on an app with many of them: about a third of a CPU profile. Keeping the
answer for each file took a warm run from 55 s to 38 s, with the same output.

## Acceptance criteria

- [ ] `#hosts` matches each file once.
- [ ] The output of `--readiness --json` is unchanged on the large-app fixture and on writebook.
- [ ] The PR gives the time of a warm run before and after.
