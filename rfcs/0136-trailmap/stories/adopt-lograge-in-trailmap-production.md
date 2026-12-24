---
title: "trailmap: one lograge line per request in production, in both apps"
status: in-progress
updated: 2026-12-23
rfc: "0136-trailmap"
cluster: null
packages: ["lograge"]
deps: ["lograge-first-npm-release"]
deps-rfc: []
est-loc: 60
priority: null
pr: trailmap#290
claim: "2026-12-23T23:04:37Z"
assignee: "adopt-lograge-in-trailmap-production"
blocked-by: null
closed-reason: null
---

## Context

Production logs several lines per request (`Started`, `Processing by`, `Rendered`, `Completed`). lograge replaces them with one. trails has the port since trails#11767.

The code is on trailmap's branch `adopt-lograge-gem-for-trailmap-productio-5292`: `config/application.ts`, `config/environments/production.ts`, the same in `rails/`, assertions in `scripts/smoke-boot.sh` and `scripts/smoke-twin-image.sh`, `docs/deploy.md` and `rails/DEVIATIONS.md`. It was checked against trails `main` at 139547eb51 installed from local tarballs. It lacks the `@blazetrails/lograge` entry in `package.json` and `pnpm-lock.yaml`, because the package is not on npm.

## Acceptance criteria

- [ ] `package.json` and `pnpm-lock.yaml` name `@blazetrails/lograge` at the same version as the other `@blazetrails/*` packages.
- [ ] In production both apps log one line per request, and a routing error still logs its message.
- [ ] `scripts/smoke-boot.sh` and `scripts/smoke-twin-image.sh` assert it, and pass in CI.
