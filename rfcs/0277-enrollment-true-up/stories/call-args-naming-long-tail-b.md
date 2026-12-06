---
title: "activestorage, vite-assets, turbo-rails, tzinfo, sqlite3 and jbuilder spell Rails' argument identifiers and enroll"
status: in-progress
updated: 2026-12-06
rfc: "0277-enrollment-true-up"
cluster: call-args-naming
packages:
  - "activestorage"
  - "jbuilder"
  - "parity"
  - "sqlite3"
  - "turbo"
  - "tzinfo"
  - "vite-assets"
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11208
claim: "2026-12-06T21:02:13Z"
assignee: "call-args-naming-actionview-helpers-leftovers"
blocked-by: null
closed-reason: null
---

## Context

Found by the `enrollment-all` audit (trailmap `/audits/enrollment-all-20261206T035221Z.md`): with every package in `enrollment.callArgsNaming` (`parity.config.ts`, read by `packages/parity/lib/api-compare/lint-call-args.ts:111`), `pnpm parity:api:calls:args` reports these naming rows (`unreceipted <pkg> <file> <tsMethod> <rubyCall> (<identifier>)`), measured at trails `9265476771`:

```text
unreceipted  activestorage  analyzer/audio-analyzer.ts  probeFrom  parse  (read)
unreceipted  activestorage  analyzer/video-analyzer.ts  probeFrom  parse  (read)
unreceipted  activestorage  attached/changes/create-one.ts  findOrBuildBlob  basename  (attachable)
unreceipted  activestorage  attached/changes/create-one.ts  findOrBuildBlob  basename  (attachable)
unreceipted  activestorage  attached/changes/create-one.ts  attachmentServiceName  validate_service_configuration  (class)
unreceipted  activestorage  downloader.ts  verifyIntegrityOf  file  (file)
unreceipted  activestorage  service/mirror-service.ts  build  new  (collect)
unreceipted  activestorage  app/models/active-storage/variation.ts  transformer  new  (except)
unreceipted  sqlite3  database.ts  constructor  open_v2  (encode)
unreceipted  sqlite3  statement.ts  toBlob  new  (this)
unreceipted  sqlite3  statement.ts  bindParams  bind_param  (index)
unreceipted  sqlite3  statement.ts  bindParams  bind_param  (var)
unreceipted  tzinfo  country.ts  _load  get  (data)
unreceipted  tzinfo  format1/country-index-definition.ts  countries  freeze  (countries)
unreceipted  tzinfo  format1/country-index-definition.ts  country  new  (descriptionDeduper)
unreceipted  tzinfo  format1/timezone-index-definition.ts  dataTimezones  frozen?  (dataTimezones)
unreceipted  tzinfo  format1/timezone-index-definition.ts  linkedTimezones  frozen?  (linkedTimezones)
unreceipted  tzinfo  timezone-proxy.ts  realTimezone  get  (identifier)
unreceipted  tzinfo  timezone-proxy.ts  _load  new  (data)
unreceipted  turbo-rails  system-test-helper.ts  each  signed_stream_name  (value)
unreceipted  turbo-rails  system-test-helper.ts  each  signed_stream_name  (value)
unreceipted  vite-assets  build.ts  writeToCache  write  (toJson)
unreceipted  vite-assets  cli/install.ts  runWithCapture  chdir  (root)
unreceipted  vite-assets  compatibility-check.ts  isCompatiblePlugin  new  (sub)
unreceipted  vite-assets  config.ts  loadRubyConfig  expand_path  (sub)
unreceipted  vite-assets  config.ts  loadRubyConfig  expand_path  (root)
unreceipted  vite-assets  config.ts  withinRoot  expand_path  (root)
unreceipted  vite-assets  config.ts  loadJson  parse  (read)
unreceipted  jbuilder  collection-renderer.ts  collectionWithTemplate  new  (scope)
unreceipted  jbuilder  jbuilder-template.ts  _renderPartialWithOptions  render_collection_with_partial  (context)
```

## Acceptance criteria

- Every row listed above is gone from `pnpm parity:api:calls:args` with the package enrolled: each TS identifier is renamed to the Rails one (camelCased), or, only where no rename can close it, carries `@missingRailsName <ruby_identifier> — PERMANENT` on the enclosing declaration.
- Each of these packages is added to `enrollment.callArgsNaming` in `parity.config.ts`.
- `pnpm parity:api:calls:args` is green.
