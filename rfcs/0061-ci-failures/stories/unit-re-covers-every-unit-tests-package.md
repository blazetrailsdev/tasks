---
title: "unit-re-covers-every-unit-tests-package"
status: in-progress
updated: 2026-12-24
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11800
claim: "2026-12-24T13:44:36Z"
assignee: "playground-firefox-smoke-misses-visible-preview-heading"
blocked-by: null
closed-reason: null
---

## Context

`UNIT_RE` (`scripts/ci/plan.mjs:92-93`) filters the packages a scoped PR's Unit
Tests job runs. It is a hand list that lags the full list in the `unit-tests`
job of `.github/workflows/ci.yml`. A package in the second list but not the
first is tested only on `main`, never on a PR, not even one that edits only that
package: `unit_packages` comes out as `none` and the job is skipped.

This turned `main` red in red-59e0fdb7: trails#11702 broke the Worker build
test of `vite-plugin-trails`, and its own PR skipped that test. That story added
`vite-plugin-trails` to `UNIT_RE`. Still missing: `omniauth-rails-csrf-protection`,
`omniauth-openid`, `actionmailer`, `libxml-ruby`, `dotenv`, `jbuilder`,
`controller-testing`, `responders`, `useragent`, `redis`, `stimulus`,
`vite-assets`, `vite-trails`, `warden`, and the two `examples/chat/packages`
entries (`surfguard`, `platform-agent`).

## Acceptance criteria

- Every package the full Unit Tests step runs is selected for a PR that changes
  it, or another lane is shown to run it on that PR.
- A test fails when the two lists differ, so a new package cannot drift.
- The added wall-clock on a typical `activesupport` PR is stated in the PR body.
