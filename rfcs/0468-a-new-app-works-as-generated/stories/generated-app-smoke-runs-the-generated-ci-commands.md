---
title: "generated-app-smoke-runs-the-generated-ci-commands"
status: in-progress
updated: 2026-12-28
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11991
claim: "2026-12-28T19:16:59Z"
assignee: "generated-app-smoke-runs-the-generated-ci-commands"
blocked-by: null
closed-reason: null
---

## Context

The generated CI workflow
(`packages/trailties/lib/generators/trails/app/templates/github/ci.yml.tt:74`
and `:125`, Rails
`vendor/rails/v8.1.4.1/railties/lib/rails/generators/rails/app/templates/github/ci.yml.tt`)
runs `bin/trails db:test:prepare test` and
`bin/trails db:test:prepare test:system`. Nothing in trails' CI runs either
command in a generated app: `scripts/generated-app-smoke.sh:28-29` passes
`--skip-system-test --skip-ci`.

Both commands failed in a fresh app until trails#11524: `node_modules/.bin` was
not on `PATH`, and vite-plugin-ruby moved vitest's root to `app/javascript`, so no
tests were found. They were then checked by hand only (a scaffold and one system
test), so either can break again unnoticed.

## Acceptance criteria

- The generated-app smoke run generates an app with system tests, adds a scaffold
  and one system test, and runs both commands exactly as the generated workflow
  spells them, with no change to the app's generated files.
- The run fails if either command exits non-zero or finds no tests.
