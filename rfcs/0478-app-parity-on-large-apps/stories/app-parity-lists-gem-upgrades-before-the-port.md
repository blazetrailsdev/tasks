---
title: "Drifted gems are listed as upgrades to make before the port"
status: in-progress
updated: 2026-12-31
rfc: "0478-app-parity-on-large-apps"
cluster: rails-version
packages: [app-parity]
deps: [app-parity-reports-the-rails-version-gap]
deps-rfc: []
est-loc: 70
priority: null
pr: trails#12103
claim: "2026-12-31T01:30:42Z"
assignee: "a-def-in-instance-eval-is-a-singleton-method"
blocked-by: null
closed-reason: null
---

## Context

The Rails policy holds for gems too: a trails package ports one version of its gem. The
`gems` level marks a different major or minor as `drift` and still counts the gem as
ported. An app with `discard 1.4.0` is told that it is ported from 2.0.0, one gem at a
time, among all the others.

`classifyGems` is at `packages/app-parity/lib/deps.ts:124`.

## Acceptance criteria

- [ ] The `gems` level prints one list of upgrades to make in the Ruby app before the
      port: each drifted gem that trails ports, its locked version and the ported version.
- [ ] A gem that is newer in the app than in trails is listed apart, since upgrading does
      not help there.
- [ ] The drift notes on the single gem lines and the `drifted` count stay. The score does
      not change.
- [ ] `--json` carries the direction of each drift.
