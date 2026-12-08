---
title: "Vendor devise 5.0.4 and create @blazetrails/devise, registered and parity-enrolled"
status: done
updated: 2026-12-08
rfc: "0273-devise-gem-port"
cluster: devise-setup
packages: ["devise"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11253
claim: "2026-12-08T11:46:18Z"
assignee: "devise-vendor-and-package-setup"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 1. Root story for devise. Precedent: trails#11023
(geared_pagination / addressable) and RFC 0220's `warden-package-setup`
for every registration point (`vendor/sources.ts`, `sources.lock.json`,
root `tsconfig.json`, both `vitest.config.ts` aliases, parity config,
test-compare path mapping, CI lanes).

## Acceptance criteria

- `vendor/sources.ts` gains `devise` at `ref: "v5.0.4"`, its lib globs
  covering `lib/devise` and `app/`; `pnpm vendor:fetch` populates
  `vendor/devise/v5.0.4/` and the lock records the SHA.
- `packages/devise` exists, published, depending on `@blazetrails/warden`,
  `@blazetrails/responders`, `@blazetrails/orm-adapter`,
  `@blazetrails/bcrypt`, `@blazetrails/trailties`, with one real port
  (`lib/devise/version.rb`, `VERSION = "5.0.4"`) so `index.ts` is not empty.
- `pnpm parity:api --package devise` and `parity:test` report the package.
