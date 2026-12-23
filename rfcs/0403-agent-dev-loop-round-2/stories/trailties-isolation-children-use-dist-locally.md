---
title: "trailties: isolation children run on dist by default on a developer host"
status: in-progress
updated: 2026-12-23
rfc: "0403-agent-dev-loop-round-2"
cluster: test-startup
packages: [trailties, activesupport, scripts]
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: trails#11753
claim: "2026-12-23T12:04:33Z"
assignee: "legacy-names-gate-tolerates-files-deleted-mid-scan"
blocked-by: null
---

## Context

`Isolation::Subprocess` (`packages/activesupport/lib/testing/isolation.ts`) starts a child for each isolated trailties test. With `ISOLATION_DIST=1` the child loads the framework from `dist` rather than transforming it from source. trails#10729 added this for CI and measured 3 to 4 times faster. The variable is set in `.github/workflows/ci.yml` and read at `vitest.config.ts:40`, but the root, trailties and activesupport `CLAUDE.md` files and `docs/` do not mention it. Only 6 of 163 local trailties runs set it, and those runs took 5.3h over 10 sessions.

On `test/engine/lazy-route-set.test.ts` (30 tests), `ISOLATION_DIST=1` took 79.5s. The default source mode was stopped, still unfinished, after 268s. Host load was about 10 for the first run and up to 24 for the second.

## Acceptance criteria

- [ ] A plain `pnpm vitest run packages/trailties/...` uses dist children when `CI` is not set. `ISOLATION_DIST=0` selects source.
- [ ] With `CI` set the default stays source and only `ISOLATION_DIST=1` selects dist, so no job changes mode. The PostgreSQL job that runs `rake/multi-dbs.test.ts` and `bin-setup.test.ts` does not set the variable, and stays on source.
- [ ] The run brings `dist` up to date first (`tsc --build`, about 1s when warm), so a child never tests an old build. If that build fails, the run stops and prints the compiler errors.
- [ ] A test shows that an edit to a `lib` file is seen by an isolated child in the next run.
- [ ] The PR body compares both modes on `test/engine/lazy-route-set.test.ts` and `test/application/configuration.test.ts`, with the same tests passing.
