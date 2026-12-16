---
title: "Create @blazetrails/devise-invitable, registered and parity-enrolled"
status: draft
updated: 2026-12-16
rfc: "0387-devise-invitable-gem-port"
cluster: invitable-setup
packages: ["devise-invitable"]
deps: ["vendor-devise-invitable-source"]
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Root package story. Precedent: `devise-vendor-and-package-setup` (trails#11253)
for every registration point: root `tsconfig.json`, both `vitest.config.ts`
aliases, `parity.config.ts`, test-compare path mapping, CI lanes.

## Acceptance criteria

- [ ] `packages/devise-invitable` exists, published, depending on
      `@blazetrails/devise`, `@blazetrails/actionmailer`,
      `@blazetrails/activejob`.
- [ ] One real port so `index.ts` is not empty:
      `lib/devise_invitable/version.rb` (`VERSION = "3.1.0"`).
- [ ] The vendor entry's `compareApi` / `compareTests` flip on and
      `pnpm parity:api --package devise-invitable` reports the package;
      `pnpm guards` is green.
