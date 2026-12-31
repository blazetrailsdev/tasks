---
title: "The twitter-clone CLI test does not read stale generated views"
status: in-progress
updated: 2026-12-31
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#12113
claim: "2026-12-31T11:59:51Z"
assignee: "an-included-hooks-skip-list-leaves-unrelated-models-exact"
blocked-by: null
closed-reason: null
---

## Context

"CLI binary checks examples/twitter-clone against its schema" (`packages/activerecord-cli/test/tsc-wrapper/cli.test.ts:77-90`) runs `trails-tsc` in `examples/twitter-clone` without building its views first. It reads whatever the gitignored `examples/twitter-clone/.trails/` holds, so a checkout whose views were built by another command or an older build fails with dozens of errors such as `This expression is not callable. Type 'never' has no call signatures.` in Devise views. This happened three times while working on trails#12068, on code whose own `pnpm typecheck` in that app passed. Rebuilding with `trails build --no-check`, as the app's `typecheck` script does, cleared it each time.

trails#12098 had a reviewed version of this test and took it out to stay under the line limit. Commit `58e16c1954` of that PR has it: it copies the app without `node_modules` and `.trails` to a temp directory, symlinks `node_modules`, builds and checks there, then adds a type error and expects `TS2322`.

## Acceptance criteria

- The test passes whatever `.trails/` holds beforehand, including Devise views left by another build.
- It does not change `examples/twitter-clone/.trails/` for a test or command running at the same time.
- It still fails on a type error in the app.
