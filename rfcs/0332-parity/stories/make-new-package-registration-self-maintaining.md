---
title: "New workspace package must not red main on Website or Guides typecheck"
status: draft
updated: 2026-08-17
rfc: "0332-parity"
cluster: null
packages: ["website", "scripts"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

A new workspace package must be added by hand to lists that `pnpm typecheck` does not check, so main can go red after the package lands. The website list is better than it was: its Vite and vitest configs share one `packages/website/aliases.ts`. These are left:

- `packages/website/aliases.ts` is still written by hand.
- `scripts/guides-typecheck/package.json` must list every `@blazetrails/*` package except the website and parity. `validatePackageCoverage()` (`scripts/guides-typecheck/check.ts:147`) fails when one is missing, but the job that runs it does not start on a PR that only adds a package.

## Acceptance criteria

- Adding `packages/<name>` with a `@blazetrails/` name cannot turn main red on the Website or Guides job: the lists are generated and checked in, or one guard fails on the PR and names every missing entry.
- A test shows that an unregistered package is found.
