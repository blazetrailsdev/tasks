---
title: "Boot loads only the configured Active Storage services, as Rails' require does"
status: in-progress
updated: 2026-12-28
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11999
claim: "2026-12-28T22:26:26Z"
assignee: "activestorage-boot-loads-only-configured-services"
blocked-by: null
closed-reason: null
---

## Context

Rails requires a service's file only when that service is built:
`vendor/rails/v8.1.4.1/activestorage/lib/active_storage/service/configurator.rb:35-40`
(`require "active_storage/service/#{class_name.to_s.underscore}_service"` in
`resolve`). An app on `Disk` never loads a cloud SDK.

trails loads all five at every boot. The `active_storage.services` initializer
(`packages/activestorage/lib/engine.ts`) awaits `Configurator.load()`, which
imports `Disk`, `Mirror`, `S3`, `GCS` and `AzureStorage`
(`packages/activestorage/lib/service/configurator.ts:12-31`). Importing the six
AWS, Google and Azure packages alone took about 0.9s in a plain Node process on
2026-12-12. Every app boot that has those optional peers installed pays it,
each isolated trailties test among them.

Loading everything was the fix for
`activestorage-engine-service-load-reads-lazy-configs` (trails#10633): the
initializer's snapshot of the configs could differ from the ones
`on_load(:active_storage_blob)` reads
(`vendor/rails/v8.1.4.1/activestorage/lib/active_storage/engine.rb:186-203`).
That bug must stay fixed.

Converged shape: the awaited step loads only the files the read configurations
name in their `service:` keys, and `resolve` still answers synchronously.

## Acceptance criteria

- [ ] Booting an app whose configurations name only `Disk` imports no
      `@aws-sdk`, `@google-cloud` or `@azure` module, and a test asserts it
- [ ] Configurations assigned after the initializer runs and before Blob loads
      still resolve their service (the trails#10633 test stays green)
- [ ] A configured service whose SDK is missing still raises
      `Missing service adapter for ...`, at the same point as now
