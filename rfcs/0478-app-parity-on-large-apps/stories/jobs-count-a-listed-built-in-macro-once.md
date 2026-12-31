---
title: "A built-in job macro that the config lists is counted once"
status: in-progress
updated: 2026-12-31
rfc: "0478-app-parity-on-large-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12129
claim: "2026-12-31T17:29:51Z"
assignee: "app-parity-reads-calls-on-block-parameters-and-self"
blocked-by: null
closed-reason: null
---

## Context

Two minor findings of the last review of trails#12103, neither blocking. `trails-parity` is a tool with no Rails counterpart.

1. A macro that the `jobs` level already counts is counted twice when `levels.jobs.macros` lists it.
   `packages/app-parity/lib/jobs.ts:8` (`JOB_MACROS`) names the built-in macros. `compareApp` adds them through `jobItems`
   (`packages/app-parity/lib/app-compare.ts:426`) and adds the configured ones through `calledMacros` (`:429`). One job
   with `queue_as :low` and `perform` scores 2/2, and 3/3 with `jobs: { macros: { queue_as: [] } }`.
2. `readGemOwners` (`packages/app-parity/lib/deps.ts:214`, `own`) counts the gems of `levels.gems.exclude` and
   `levels.gems.localPackages` as covered. This is deliberate: the app says that it does not need a port of them, and
   `--readiness` lists what is missing. The README's `coveredGems` entry (`packages/app-parity/README.md:517`) does not say so.

## Acceptance criteria

- A call of a macro in `JOB_MACROS` gives one item when `levels.jobs.macros` lists it too, and the option keys listed there are still compared.
- A test holds the score of a job with `queue_as` with and without that config.
- The README's `coveredGems` entry says that gems in `exclude` and `localPackages` count as covered.
