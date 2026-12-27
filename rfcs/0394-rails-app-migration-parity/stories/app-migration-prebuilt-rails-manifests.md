---
title: "Publishable app-migration CLI with prebuilt Rails manifests"
status: in-progress
updated: 2026-12-27
rfc: "0394-rails-app-migration-parity"
cluster: app-tooling
packages: [parity, app-parity]
deps: [app-migration-rails-api-readiness, app-parity-package]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11913
claim: "2026-12-27T00:38:40Z"
assignee: "app-migration-port-order-planner"
blocked-by: null
closed-reason: null
---

## Context

The readiness report needs Rails-side manifests that today are built from
`vendor/rails` by `packages/parity/lib/api-compare/build.ts`. RFC 0263
`app-parity-package` publishes the app tool but not those manifests. The
internal gates (`parity:api`, `parity:test`, `APP_PACKAGE_ROOTS` at
`packages/parity/lib/api-compare/config.ts:186`) stay repo-internal.

## Acceptance criteria

- [ ] Release builds the Rails-side manifests the readiness and level reports
      need, and ships them in the published package.
- [ ] The published CLI runs in a directory with no `vendor/` and no network.
- [ ] No internal gate command is exported from the published entry point.
- [ ] A test fails when the shipped manifests are stale for the vendored Rails
      ref.
