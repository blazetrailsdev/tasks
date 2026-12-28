---
title: "generated-plugin-lints-unawaited-promises"
status: draft
updated: 2026-12-23
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

A new app's `eslint.config.mjs` turns on `no-floating-promises` and
`no-misused-promises`
(`packages/trailties/lib/generators/trails/app/templates/eslint.config.mjs.tt`,
RFC 0416). A generated plugin or engine has its own config,
`packages/trailties/lib/generators/trails/plugin/templates/eslint.config.js.tt`,
written by `plugin-generator.ts:126`, and it does not. An engine's controllers can
include `Pundit::Authorization` as an app's do, so
`if (!policy(post).isEdit()) return;` passes its lint.

## Acceptance criteria

- [ ] A generated plugin and a generated engine turn on both rules, with the type
      information they need, for `lib`, `app`, `test` and the dummy app.
- [ ] A freshly generated engine with a scaffold lints clean, and a test proves both
      mistakes are reported.
