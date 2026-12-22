---
title: "pnpm deps:finish: papers, generator templates and ci.yml for a Dependabot PR"
status: in-progress
updated: 2026-12-22
rfc: "0284-npm-dependency-upgrades"
cluster: automation
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11719
claim: "2026-12-22T18:04:40Z"
assignee: "coupled-npm-pins-follow-their-vendored-ref"
blocked-by: null
closed-reason: null
---

## Context

RFC 0284 § "Automation". Dependabot edits manifests and `pnpm-lock.yaml` and runs no script of ours.
A bump also has to reach `papers.lock.json` (`pnpm papers --write`, checked by ci.yml's `papers`
job), the ranges in `packages/trailties/lib/generators/trails/app/templates/package.json.tt` and
`packages/activerecord-cli/lib/init.ts`, and prettier's version in `.github/workflows/ci.yml` (two
`npx --yes prettier@<version>` calls, which nothing holds to `package.json`).

## Acceptance criteria

- [ ] `pnpm deps:finish` writes `papers.lock.json`, moves both templates' ranges to the workspace manifests, and moves `ci.yml`'s prettier version to `package.json`'s
- [ ] Run on a tree that needs nothing, it changes no file
- [ ] A test fails when `ci.yml`'s prettier version differs from `package.json`'s
- [ ] CONTRIBUTING.md says how to finish a Dependabot PR: run it, commit with `[dependabot skip]` in the message, push
