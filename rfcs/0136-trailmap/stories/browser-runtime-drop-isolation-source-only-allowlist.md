---
title: "Drop the SOURCE_ONLY isolation-resolver entry for browser-runtime"
status: in-progress
updated: 2026-12-05
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11167
claim: "2026-12-05T20:39:09Z"
assignee: "browser-runtime-drop-isolation-source-only-allowlist"
blocked-by: null
closed-reason: null
---

## Context

`@blazetrails/browser-runtime` (trails#10927) is source-only: Vite consumes `lib/*.ts` directly and there is no `build`. So that `ISOLATION_DIST` subprocesses don't resolve its `lib/` files to a `dist/` that never exists, `scripts/ci/isolation-dist-resolver.ts` carries `SOURCE_ONLY = new Set(["browser-runtime"])`. Those files are globbed by `packages/ruby-compat/test-setup/class-paths.ts`. Its `exports` were also narrowed to `./*.ts` to satisfy `scripts/test-deps/package-exports-wildcard.test.ts`.

## Acceptance criteria

- Pick one of two fixes. Either give browser-runtime a build that emits `dist/`, keeping Vite's virtual-module imports working, or remove its files from the `class-paths.ts` glob, since it has no Ruby classes.
- `SOURCE_ONLY` in `scripts/ci/isolation-dist-resolver.ts` is deleted.
- The Trailties shards pass with `ISOLATION_DIST=1`.
