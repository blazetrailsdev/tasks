---
title: "Vendor devise-passwordless v1.1.0 as a vendor source"
status: draft
updated: 2026-12-16
rfc: "0000-devise-passwordless-gem-port"
cluster: passwordless-setup
packages: ["devise-passwordless"]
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

devise-passwordless is not vendored (`vendor/sources.ts` has no entry). RFC
§ Design 1 gives the entry; devise's entry is the model.

## Acceptance criteria

- [ ] `vendor/sources.ts` gains `devise-passwordless` at `ref: "v1.1.0"`, lib
      and spec paths as RFC § Design 1, comparison off with a reason naming
      `devise-passwordless-package-setup`.
- [ ] `pnpm vendor:fetch` populates `vendor/devise-passwordless/v1.1.0/`;
      `sources.lock.json` records SHA `67f996f1ea60efd26d9594437855e83c5daedc48`.
