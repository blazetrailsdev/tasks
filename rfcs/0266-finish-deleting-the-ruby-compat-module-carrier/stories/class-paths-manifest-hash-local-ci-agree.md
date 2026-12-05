---
title: "class-paths-manifest-hash-local-ci-agree"
status: in-progress
updated: 2026-12-05
rfc: "0266-finish-deleting-the-ruby-compat-module-carrier"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11163
claim: "2026-12-05T18:03:49Z"
assignee: "class-paths-manifest-hash-local-ci-agree"
blocked-by: null
closed-reason: null
---

## Context

trails#11141 made `packages/parity/lib/api-compare/ruby-extract.ts:37` pass `PARITY_CONFIG_PATH`. `extract-ruby-api.rb`'s `ruby_api_inputs` (around line 39) folds that file into `inputsHash`, so a manifest built locally by `pnpm parity:api` includes `parity.config.ts` in its hash. CI's `ruby-api` step (`.github/workflows/ci.yml:2513`) does not set `PARITY_CONFIG_PATH`, so its manifest hash leaves the file out. `requireRailsManifest` in `class-paths.ts` hashes only `vendor/sources.lock.json`, `vendor/sources.ts` and `extract-ruby-api.rb`, which matches CI. The result is that locally `pnpm parity:class-paths` reports every fresh `rails-api.json` as stale.

## Acceptance criteria

- CI's ruby extraction and local `parity:api` hash the same inputs. For example, CI sets `PARITY_CONFIG_PATH` and its cache keys (ci.yml:2505 and the second restore near :2857) include `parity.config.ts`, and `requireRailsManifest` adds `parity.config.ts` to its list.
- `pnpm parity:class-paths --check` passes both locally, right after `pnpm parity:api`, and in CI.
