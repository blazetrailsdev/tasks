---
title: "rails-public-singleton-methods-ported-protected"
status: in-progress
updated: 2026-12-28
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11989
claim: "2026-12-28T14:20:17Z"
assignee: "a-ruby-writer-that-only-assigns-is-not-paired"
blocked-by: null
closed-reason: null
---

## Context

Ruby's `private` does not apply to `def self.x`. Until trails#11960 the extractor recorded such a method as
private, so these ports were written `protected` / `private` and `@internal` to match. Ruby has each one public:

- `Rails::Generators::Base` in `packages/trailties/lib/generators/base.ts:418-495`: `banner`, `baseName`,
  `generatorName`, `defaultValueForOption`, `defaultAliasesForOption`, `defaultForOption`, `usagePath`,
  `defaultGeneratorRoot` (`vendor/rails/v8.1.4.1/railties/lib/rails/generators/base.rb:329-422`), and the
  `defaultGeneratorRoot` override in `generators/trails/db/system/change/change-generator.ts:40`.
- `Logger.normalizeSources` in `packages/activesupport/lib/logger.ts:78`
  (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/logger.rb:47`).
- `liveThreadPoolExecutor`, tagged `@internal`, in `packages/actionpack/lib/action-controller/metal/live.ts:357`
  (`vendor/rails/v8.1.4.1/actionpack/lib/action_controller/metal/live.rb:427`).

## Acceptance criteria

- [ ] Each listed method is public in the port, with no `@internal` tag.
- [ ] `pnpm parity:api:visibility --report` gives no advisory row for `Generators::Base` or `Logger`.
