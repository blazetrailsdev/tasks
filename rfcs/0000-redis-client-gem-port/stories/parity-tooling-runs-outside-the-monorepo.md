---
title: "Run parity:api and parity:test from a repository outside trails"
status: draft
updated: 2026-12-22
rfc: "0000-redis-client-gem-port"
cluster: sidekiq-prerequisites
packages: [parity]
deps: []
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The Sidekiq port lives in its own repository, because Sidekiq is LGPL-3.0. That repository needs the same `parity:api`, `parity:test` and lint gates (`@blazetrails/parity/eslint`), but `@blazetrails/parity` is `private: true` and `packages/parity/lib/config.ts` imports `vendor/sources.ts` by a relative path. RFC 0394's `app-migration-trailmap-adopter` covers the published app-parity CLI, not these gem gates.

## Acceptance criteria

- [ ] A repository with its own `parity.config.ts`, vendored gem and `packages/`-free layout can run `parity:api` and `parity:test` from an installed package.
- [ ] The vendored source list comes from that repository, not from trails' `vendor/sources.ts`.
- [ ] The `@blazetrails/parity/eslint` rules load from the installed package and read the manifests of the repository they run in, through `configureParityPlugin`. The root `eslint/` rules that cover only trails' own packages stay private.
- [ ] `@blazetrails/parity` is no longer `private`: it has a build, a `files` list and a publishable version, and the release workflow includes it. Its first publication is in `redis-client-first-npm-release`.
- [ ] A CI test packs the package, installs it in a temporary directory outside the workspace, and runs both commands and the lint rules on a small fixture gem.
- [ ] No Sidekiq source or fixture is added to the trails repository.
