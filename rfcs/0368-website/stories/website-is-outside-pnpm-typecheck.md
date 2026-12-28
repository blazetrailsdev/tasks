---
title: "website-is-outside-pnpm-typecheck"
status: draft
updated: 2026-09-03
rfc: "0368-website"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/website` is not in the root `tsconfig.json` `references`, and `scripts/typecheck.mjs` runs
only `tsc --build`, so `pnpm typecheck` never compiles it. The playground is checked by
`pnpm examples:typecheck` (`scripts/examples-typecheck.sh`), and CI's Website job builds the site, but
`vite build` does not check types. So a type error under `packages/website/src` or in
`packages/website/*.ts` is green everywhere: trails#7438 left a type import of a name
`@blazetrails/activesupport` no longer exported, and only a reviewer saw it.

The sync half is done: the package's `prepare` and `pretest` scripts run `svelte-kit sync`
(`packages/website/package.json:17-18`).

## Acceptance criteria

- `pnpm typecheck` compiles `packages/website/src`, by adding it to the root `references` or by a step in
  `scripts/typecheck.mjs` that syncs first.
- An import of a name `@blazetrails/activesupport` does not export, added under `packages/website/src`,
  makes `pnpm typecheck` fail. It passes today.
