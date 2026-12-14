---
title: "One local command type-checks the example apps"
status: done
updated: 2026-12-14
rfc: "0380-ci-and-dev-time-round-3"
cluster: null
packages: ["scripts"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11418
claim: "2026-12-14T01:13:21Z"
assignee: "changed-code-runs-the-tests-of-its-dependents"
blocked-by: null
closed-reason: null
---

## Context

The trace on trails#11411 gave each of 120 randomly sampled failed CI runs (of the 476 failed PR runs from Nov 29 to Dec 12) one root cause from its logs. In 6 of them the root cause was an example app or guide that no longer type-checks after a framework signature changed (campfire, electron-writebook, the guides). `pnpm typecheck` does not cover them; CI runs each app's own `pnpm typecheck` plus `pnpm guides:typecheck` in "Examples type check" (`.github/workflows/ci.yml`). Locally electron-writebook took 57s on a loaded host and the guides 2s.

Runs: 46727765559 47214273411 47351072844 47456502043 47505938942 47592290154

## Acceptance criteria

- [ ] One local command runs what the CI step runs, and the CI step calls that command.
- [ ] State its time for all apps, and bring it down if the apps can share a build.
- [ ] CLAUDE.md § "Before you open the PR" names it for a PR that changes an exported member's type.
