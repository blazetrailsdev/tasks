---
title: "release.yml's remaining npm queries have no timeout, so one stall can cancel a job unnamed"
status: in-progress
updated: 2027-01-02
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: trails#12209
claim: "2027-01-02T10:11:51Z"
assignee: "build-views-strict-locals-render-test-nears-its-timeout"
blocked-by: null
closed-reason: null
---

## Context

trails#12147 put a timeout on the npm requests in `scripts/release/await-published.sh` and
`scripts/release/dist-tags-check.sh`. Three queries in the release run still have none:

- `.github/workflows/release.yml:254`, "Point latest at the alpha":
  `npm view "$name" dist-tags.alpha`, run for each package in turn. npm's defaults are
  `fetch-timeout=300000` and `fetch-retries=2`, so one stalled request can use most of the job's
  20 minutes. The job is then cancelled with `latest` moved for some packages and no package named.
- `.github/workflows/release.yml:195`, Publish: `npm view "$spec" version`, in `publish_one`.
- `scripts/release/bootstrapped-check.sh:9`: `curl` without `--max-time`, in a 15 minute job.

Not seen in a run so far; found by reading the code after the review of trails#12147 raised the same
defect in the other two scripts. This is npm release tooling with no Rails counterpart.

`release.yml` runs the tag's own copy, so the change takes effect from the next release tag.

## Acceptance criteria

- Both `npm view` calls in `release.yml` pass `--fetch-timeout` and `--fetch-retries`, as
  `dist-tags-check.sh:17` does.
- `bootstrapped-check.sh`'s `curl` passes `--max-time`, and a request that times out is asked again
  within the existing attempts or reported by package name.
- "Point latest at the alpha" names the package it was waiting on before its job timeout.
