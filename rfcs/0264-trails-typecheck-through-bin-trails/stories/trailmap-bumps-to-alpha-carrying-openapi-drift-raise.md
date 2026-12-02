---
title: "trailmap-bumps-to-alpha-carrying-openapi-drift-raise"
status: blocked
updated: 2026-12-02
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: "waiting on an operator release: no @blazetrails alpha newer than 0.1.0-alpha0.5 is published (npm, 2026-12-02), and release.yml publishes only on a v* tag push; trails#10994 and trails#11004 merged to main on 2026-12-02 after alpha0.5 was cut. Unblock once alpha0.6 (or later) is on npm"
closed-reason: null
---

## Context

Found while working `trailmap-test-env-raises-on-openapi-drift` (2026-12-02).

trailmap no longer installs trails from `vendor/blazetrails-*.tgz`: its `main`
pins every `@blazetrails/*` package to the published `0.1.0-alpha0.4`
(`package.json`, since trailmap#226), and trailmap#231 is the open draft bump
to `0.1.0-alpha0.5`.

The `"raise"` mode of `config.actionController.openapiDriftCheck` landed in
trails#11004 (`packages/trailties/lib/rack/openapi-drift-check.ts:20-26,68`),
after `0.1.0-alpha0.5` was published on 2026-12-01: the published
`@blazetrails/trailties@0.1.0-alpha0.5` tarball's
`dist/rack/openapi-drift-check.js` has no `"raise"` arm. trailmap#231 is also
held on alpha0.5 by the two OpenAPI generator regressions fixed in
trails#10994.

So trailmap cannot set `openapiDriftCheck = "raise"` until a later alpha is
published from a trails `main` that carries trails#10994 and trails#11004, and
trailmap is bumped to it.

## Acceptance criteria

- An `@blazetrails/*` alpha newer than `0.1.0-alpha0.5` is published from a
  trails `main` at or after trails#11004.
- trailmap's `package.json` and `pnpm-lock.yaml` pin every `@blazetrails/*`
  package to that alpha, in a PR that changes nothing else (trailmap#231 or its
  successor), and trailmap's CI is green on it, `typecheck`'s
  `openapi --check` included.
