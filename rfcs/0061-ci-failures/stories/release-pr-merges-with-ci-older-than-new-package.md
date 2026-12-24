---
title: "A release PR can merge without bumping a package added to main after its CI ran"
status: in-progress
updated: 2026-12-24
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11800
claim: "2026-12-24T13:44:36Z"
assignee: "playground-firefox-smoke-misses-visible-preview-heading"
blocked-by: null
closed-reason: null
---

## Context

A release PR can merge with CI that predates a package added to `main`.
trails#11720 (v0.1.0-alpha0.17) last ran CI on a commit from 19:09Z on
2026-12-22. trails#11715 then merged `packages/devise-security` and
`packages/rails-email-validator` at alpha0.16, and #11720 merged at 19:31Z.
The two changes touch different files, so git saw no conflict, and "share one
lockstep version" (`scripts/package-publish-shape.test.ts:38`) never ran on
the combined tree. The `main` ruleset's required `CI` check has
`strict_required_status_checks_policy: false`, so an out-of-date branch may
merge. `release-tag.yml` was the first thing to notice, after the merge, and it
turned `main` red (story red-7152dbd7).

## Acceptance criteria

- A release PR (`versionChanged` in `scripts/ci/plan.mjs:276`) cannot merge
  while a public package on current `main` is not at the release version, or
  the release version is applied to such a package without a second PR.
- Other PRs are not required to be up to date with `main`.
- `docs/releasing.md` step 1 describes the mechanism.
