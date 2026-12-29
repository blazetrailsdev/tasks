---
title: "an-empty-storage-entry-fails-the-boot"
status: draft
updated: 2026-12-29
rfc: "0298-activestorage"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Configurator.load` (`packages/activestorage/lib/service/configurator.ts:25`) destructures `service` from every entry, so a `config/storage.ts` with `amazon: process.env.S3_BUCKET ? { ... } : undefined` fails the boot with `TypeError: Cannot destructure property 'service'`, even when the app uses `local`. `Registry#fetch("local")` accepts the same configurations.

Rails reads an entry only when that service is built: `build` calls `config_for(service_name)` and then `config.fetch(:service)` (`vendor/rails/v8.1.4.1/activestorage/lib/active_storage/service/configurator.rb:15-20`). An empty entry for an unused service is never looked at. Introduced by trails#11999, which loads each configured service's module at boot; found in its review.

## Acceptance criteria

- [ ] `Configurator.load` skips an entry that is `null` or `undefined`, so an app that uses another service boots, as in Rails.
- [ ] Building the empty service itself still raises, as `config.fetch(:service)` on `nil` does in Rails.
- [ ] `packages/activestorage/test/service/configurator.trails.test.ts` covers an empty entry beside a used one, and fails without the fix.
