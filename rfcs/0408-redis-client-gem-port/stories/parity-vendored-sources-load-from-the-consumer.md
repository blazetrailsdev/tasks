---
title: "The vendored-source engine ships in @blazetrails/parity; the source list stays in the repository"
status: in-progress
updated: 2026-12-23
rfc: "0408-redis-client-gem-port"
cluster: parity-outside-monorepo
packages: [parity]
deps: []
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11749
claim: "2026-12-23T10:04:35Z"
assignee: "parity-vendored-sources-load-from-the-consumer"
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/config.ts` and 23 other parity modules import `vendor/sources.ts` by relative path, and `parity vendor:fetch` maps to `../../../vendor/fetch.ts`. Those files mix two things: the engine (types, `validateSources`, `sourceRoot`, `activeVersion`, the `*Manifest` builders, the fetcher and its lock file) and trails' own `SOURCES` list.

On 2026-12-22 a copy of the package was run from a directory outside trails. `--help`, `api`, `test`, `staged`, `pre-push`, `changed`, `vendor:fetch` and `guards` all failed, five of them (`--help` included) on a missing `vendor/` module.

## Acceptance criteria

- [ ] The engine half of `vendor/sources.ts` and `vendor/fetch.ts` lives in `packages/parity/lib`. `vendor/sources.ts` keeps only the `SOURCES` data and imports its types from the package.
- [ ] No non-test file under `packages/parity/{bin,lib,eslint}` imports from a `vendor/` directory by relative path. Sources come from the loaded config.
- [ ] `vendor:fetch` reads the consuming repository's source list and writes that repository's `vendor/` and `vendor/sources.lock.json`.
- [ ] `pnpm parity:api` and `pnpm parity:test` numbers in trails are unchanged.
