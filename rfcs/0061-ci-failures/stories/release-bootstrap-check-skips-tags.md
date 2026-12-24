---
title: "Check that every package is on npm before a tag publishes"
status: done
updated: 2026-12-24
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: trails#11789
claim: "2026-12-24T02:42:07Z"
assignee: "ar-i18n-test-leaks-replaced-backend"
blocked-by: null
closed-reason: null
---

## Context

`.github/workflows/release.yml:156-157`: the Publish job's "Every package is
bootstrapped" step has `if: github.ref_type == 'branch'`, so it runs for a
`release/v*` rc publish and is skipped for a tag. A public package added after
the release branch was cut is therefore never checked. npm trusted publishing
cannot create a package, so on the tag the Publish step publishes the other
packages, then fails for the new one, and leaves a partial release.

v0.1.0-alpha0.17 met this: trails#11715 added `@blazetrails/devise-security`
and `@blazetrails/rails-email-validator` after the release branch was cut, and
trails#11722 merged and tagged while both still answered E404 on npm.

## Acceptance criteria

- On a tag, a public package that is not on npm fails the job before any
  package is published, naming the package and `pnpm release:bootstrap`.
- The rc publish from a `release/v*` branch keeps its check.
- `docs/releasing.md` says the check covers both.
