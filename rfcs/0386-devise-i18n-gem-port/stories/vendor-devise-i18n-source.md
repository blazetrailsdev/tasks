---
title: "Vendor devise-i18n v1.12.1 as a vendor source"
status: in-progress
updated: 2026-12-22
rfc: "0386-devise-i18n-gem-port"
cluster: devise-i18n-setup
packages: ["devise-i18n"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11728
claim: "2026-12-22T22:38:36Z"
assignee: "vendor-devise-i18n-source"
blocked-by: null
closed-reason: null
---

## Context

devise-i18n is not vendored (`vendor/sources.ts` has no entry). RFC § Design 1.

## Acceptance criteria

- [ ] `vendor/sources.ts` gains `devise-i18n` at `ref: "v1.12.1"`, paths as RFC
      § Design 1, comparison off with a reason naming `devise-i18n-package-setup`.
- [ ] `pnpm vendor:fetch` populates `vendor/devise-i18n/v1.12.1/`;
      `sources.lock.json` records SHA `f2713666732f5fb86bf4aa716c9a6c2b27828ca5`.
