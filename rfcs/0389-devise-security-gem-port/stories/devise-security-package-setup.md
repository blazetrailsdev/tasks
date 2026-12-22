---
title: "Create @blazetrails/devise-security, registered and parity-enrolled"
status: in-progress
updated: 2026-12-22
rfc: "0389-devise-security-gem-port"
cluster: security-setup
packages: ["devise-security"]
deps: ["vendor-devise-security-source"]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11715
claim: "2026-12-22T17:38:54Z"
assignee: "devise-security-package-setup"
blocked-by: null
closed-reason: null
---

## Context

Precedent `devise-vendor-and-package-setup` (trails#11253).

## Acceptance criteria

- [ ] `packages/devise-security` exists, published, depending on
      `@blazetrails/devise` and `@blazetrails/activemodel`.
- [ ] One real port: `lib/devise-security/version.rb`.
- [ ] `pnpm parity:api --package devise-security` reports the package;
      `pnpm guards` green.
