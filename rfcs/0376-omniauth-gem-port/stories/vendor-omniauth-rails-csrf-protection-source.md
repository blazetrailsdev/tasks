---
title: "Vendor omniauth-rails_csrf_protection v2.0.1 as a vendor source"
status: in-progress
updated: 2026-12-17
rfc: "0376-omniauth-gem-port"
cluster: oa-app
packages: ["omniauth-rails-csrf-protection"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11527
claim: "2026-12-17T11:10:59Z"
assignee: "vendor-omniauth-rails-csrf-protection-source"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 8. `omniauth-rails_csrf_protection` is not vendored
(`vendor/sources.ts` has no entry). The `omniauth` entry is the model.

## Acceptance criteria

- [ ] `vendor/sources.ts` gains `omniauth-rails_csrf_protection`
      (`https://github.com/cookpad/omniauth-rails_csrf_protection.git`,
      `ref: "v2.0.1"`), package `omniauth-rails-csrf-protection`,
      `libPath: "lib/omniauth/rails_csrf_protection"`,
      `libEntryFile: "lib/omniauth/rails_csrf_protection.rb"`,
      `testPath: "test"`, comparison off with a reason naming
      `omniauth-rails-csrf-protection-port`.
- [ ] `pnpm vendor:fetch` populates it; `sources.lock.json` records commit
      `c4f53d72e6a278c02f1a6d294c4f8004354ee0b7`.
