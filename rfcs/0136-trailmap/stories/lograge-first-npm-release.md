---
title: "Publish @blazetrails/lograge to npm and bump trailmap to it"
status: draft
updated: 2026-12-23
rfc: "0136-trailmap"
cluster: null
packages: ["lograge"]
deps: ["trailmap-suite-runs-on-vitest-5"]
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`@blazetrails/lograge` (`packages/lograge/package.json` in trails) merged in trails#11767 on 2026-12-23, after `v0.1.0-alpha0.17` was tagged. npm answers 404 for it. trailmap installs `@blazetrails/*` from the registry only, so it cannot adopt the package. `docs/releasing.md`, "Adding a package", has the steps.

The adoption needs the next release and not only the bootstrap version: lograge imports `@blazetrails/trailties/rack/logger` and relies on actionpack awaiting `appendInfoToPayload`, both added by the same PR.

## Acceptance criteria

- [ ] `pnpm release:bootstrap` has run for `@blazetrails/lograge`. This is an operator step (npm org owner, 2FA).
- [ ] A release cut after trails#11767 is on npm and contains `@blazetrails/lograge`.
- [ ] trailmap's `@blazetrails/*` versions are bumped to that release, in a PR of its own.
