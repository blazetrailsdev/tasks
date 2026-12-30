---
title: "trails new: refuse --edge and --main, and install published versions only"
status: in-progress
updated: 2026-12-30
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12090
claim: "2026-12-30T20:33:03Z"
assignee: "generated-app-passes-its-own-prettier-check"
blocked-by: null
closed-reason: null
---

## Context

`trails new --edge` and `--main` (alias `--master`) write `github:blazetrailsdev/trails#<branch>` (`packages/trailties/lib/generators/app-base.ts`, `trailsPackageEntry`). Read from the code, not run, neither package manager can use it:

- npm has no git-subdirectory specifier, so it installs the private monorepo root.
- pnpm gets `&path:/packages/<name>`, but the packages commit no `dist`, have no `prepare` script, and depend on each other through `workspace:*`.

`--edge` in a stable release also names an `X-Y-stable` branch, and none exists.

Operator decision, 2026-12-30: trails does not publish from `main`, and a generated app installs published versions only. This story used to ask for prereleases published from `main`; it now asks for the flags to be refused. `--dev` stays as the way to run unreleased code.

## Acceptance criteria

- `--edge`, `--main` and `--master` stop with an error before any file is written. The error says trails installs published versions only, and points to `--dev` for a local checkout.
- The `github:blazetrailsdev/trails#<branch>` specifiers and the generated "Bundle edge Trails instead" hint are gone, with any code only they used.
- `--dev` works as before.
- The difference from Rails is recorded the way the trails repo records deviations, including for the ported tests `edge option`, `edge option during alpha`, `main option` and `master option`.
- Tests cover the refusal of each flag, and that no files are written.
- No workflow publishes from `main`.
