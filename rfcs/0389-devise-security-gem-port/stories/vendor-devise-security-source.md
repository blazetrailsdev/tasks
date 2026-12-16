---
title: "Vendor devise-security v0.18.0 as a vendor source"
status: draft
updated: 2026-12-16
rfc: "0389-devise-security-gem-port"
cluster: security-setup
packages: ["devise-security"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

devise-security is not vendored (`vendor/sources.ts` has no entry). RFC
§ Design 1.

## Acceptance criteria

- [ ] `vendor/sources.ts` gains `devise-security` at `ref: "v0.18.0"`, paths as
      RFC § Design 1, comparison off with a reason naming
      `devise-security-package-setup`.
- [ ] `pnpm vendor:fetch` populates `vendor/devise-security/v0.18.0/`;
      `sources.lock.json` records SHA `29ac90938436471498353328b61ee82d3e946341`.
