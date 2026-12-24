---
title: "A package's trailing-slash vitest alias shadows its root import"
status: in-progress
updated: 2026-12-24
rfc: "0403-agent-dev-loop-round-2"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11815
claim: "2026-12-24T18:45:37Z"
assignee: "tasks-ingest-to-refuses-a-commit-ahead-of-the-checkout"
blocked-by: null
closed-reason: null
---

## Context

`vitest.config.ts` gives a package two string aliases, `"@blazetrails/<pkg>/"` for its subpaths and `"@blazetrails/<pkg>"` for its root. Vite drops the trailing slash of the first, so it also matches the bare root import and wins. `@blazetrails/<pkg>` then resolves to the directory `packages/<pkg>/lib`, which only works by luck where that directory holds an `index.ts`.

Found in trails#11770: six `PunditAppTest` cases failed in CI's Unit Tests job with `cannot load such file -- @blazetrails/pundit`, because isolated apps run from source there. They passed locally, where the isolated children use `dist` (`packages/trailties/CLAUDE.md`). The fix was an exact `/^@blazetrails\/pundit$/` entry, now at `vitest.config.ts:829`, in place of the string root entry.

On main at the time of writing, two packages have the same shape and no exact entry:

- `hashie`: `vitest.config.ts:388-389`, root file `packages/hashie/lib/hashie.ts`
- `turbo`: `vitest.config.ts:476-477`, root file `packages/turbo/lib/turbo-trails.ts`

Resolving `@blazetrails/hashie` and `@blazetrails/turbo` through Vite's plugin container with those two string entries returns `packages/hashie/lib` and `packages/turbo/lib`, not a file. No test is known to fail from it today; an isolated app that requires either package from source is where it would.

## Acceptance criteria

- `@blazetrails/hashie` and `@blazetrails/turbo` resolve to their root files from source, by exact regex entries like pundit's, and their string root entries are removed.
- Other string root entries that an exact regex already shadows (`oauth2`, `omniauth`, `omniauth-oauth2`, `omniauth-openid`, `omniauth-rails-csrf-protection`) are removed as dead.
- A test or guard fails when a package has a `"@blazetrails/<pkg>/"` string alias, a root file other than `lib/index.ts`, and no exact root entry. It fails on the config as it is before this change.
