---
title: "Tag and publish automatically when a release PR merges"
status: in-progress
updated: 2026-12-05
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11165
claim: "2026-12-05T19:09:25Z"
assignee: "actionmailbox-postmark-ingress-secret-key-base-flake"
blocked-by: null
closed-reason: null
---

## Context

A release is a `chore(release): v<version>` PR made by `pnpm release:version`.
After it merges, `docs/releasing.md:11` says to tag the merge commit `v<version>`
and push the tag by hand. `.github/workflows/release.yml` runs only on
`push: tags: ["v*"]`, so nothing reaches npm until someone does that.

The step is easy to miss when an agent makes the release. Its work ends when
the PR merges. trails#11126 (`v0.1.0-alpha0.8`) merged on 2026-12-05 at
01:07 UTC as `87f7f0e36a`, and no tag was pushed. Nothing was published until
the operator noticed and the tag was pushed by hand.

A tag pushed with the workflow's own `GITHUB_TOKEN` does not trigger
another workflow. So a job that only creates the tag would still leave
`release.yml`'s `push: tags` trigger unfired.

## Acceptance criteria

- A push to `main` that changes `packages/trails/package.json`'s `version` to
  one with no `v<version>` tag creates that tag on the pushed commit.
- Publishing then runs without anyone doing anything: either the tag is pushed
  with a token that triggers workflows (a GitHub App or a fine-grained PAT), or
  the tagging workflow calls `release.yml`'s publish job directly
  (`workflow_call`).
- `release.yml` still checks that the tag matches the version, and a tag pushed
  by hand still publishes.
- A push whose version already has a tag does nothing, so re-running the job is
  safe.
- `docs/releasing.md` step 2 says the tag is pushed automatically, and says what
  to do if that fails.
