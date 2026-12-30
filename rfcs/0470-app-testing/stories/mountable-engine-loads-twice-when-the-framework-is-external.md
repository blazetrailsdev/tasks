---
title: "mountable-engine-loads-twice-when-the-framework-is-external"
status: in-progress
updated: 2026-12-30
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12089
claim: "2026-12-30T20:50:22Z"
assignee: "assertion-default-messages-evaluate-on-the-passing-path"
blocked-by: null
closed-reason: null
---

## Context

A mountable engine's own files load twice under vitest when the framework
packages are external: once through vitest's module runner (the tests' imports)
and once natively (the framework's loader calling `import()`). `isolateNamespace`
(`packages/trailties/lib/engine.ts:106-126`) defines `tableNamePrefix` on one
copy of the engine module, so a model from the other copy has no prefix.

Reproduced in trails while working on `trailties-lanes-slower-after-vitest-5`:
adding `server: { deps: { external: [/\/packages\/[^/]+\/dist\//] } }` to the
`vitest.config.ts` of a `--mountable` plugin makes "scaffold tests pass by
default inside mountable engine"
(`packages/trailties/test/generators/scaffold-generator.test.ts:618`) fail with
`no such table: users` in "should create user" and "should destroy user": 8
runs, 2 errors. The table is `bukkits_users`. Without the setting it passes. The
namespaced and `--api` mountable cases fail too.

Our tests do not see this because the framework is linked from
`packages/*/dist`, which vitest transforms. A published install has it in
`node_modules`, which vitest leaves external by default, so a real mountable
engine is expected to fail the same way. That has not been tried against a
published version.

Rails has one copy of every constant, so its generated engine tests pass as
written (`vendor/rails/v8.1.4.1/railties/test/generators/scaffold_generator_test.rb`,
"scaffold tests pass by default inside mountable engine").

## Acceptance criteria

- [ ] It is confirmed or ruled out that a mountable engine generated from a
      published version fails its scaffold tests this way.
- [ ] With the framework external, the engine's module, models and controllers
      are one copy each in a test process, and the three mountable scaffold
      cases pass.
- [ ] `packages/trailties/test/support/plugin-helpers.ts` marks the framework
      external for every generated plugin, as the app template does.
