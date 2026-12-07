---
title: "Public ivar mirrors become internal or protected"
status: in-progress
updated: 2026-12-07
rfc: "0277-enrollment-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11241
claim: "2026-12-07T19:31:04Z"
assignee: "call-args-no-js-equivalent-receiver-aware"
blocked-by: null
closed-reason: null
---

## Context

`enroll-naming-shape-all-packages` enrolled every package directory in `enrollment.namingShape` (`parity.config.ts`). The gate (`packages/parity/lib/api-compare/lint-naming-shape.ts`) only stops debt rising per changed file, so existing debt is held, not converged. `pnpm parity:api:naming-shape --list` reports these 41 rows (`package/file:line name (Ruby counterpart)`) for CLAUDE.md § "A `?` or `_` in a name" rule 2(b): an `@ivar` mirror (`_newRecord`) is TS `private` / `protected` / `#`, or carries `@internal`; mark each one so.

The per-package `<package>-surfaced-deviations` buckets do not exist for most of these packages, so the debt is filed here.

```text
actioncable/channel/streams.ts:27 _streams (channel/streams.rb:157)
actionmailer/test-case.ts:91 _oldPerformDeliveries (test_case.rb @old_perform_deliveries)
actionmailer/test-case.ts:92 _oldDeliveryMethod (test_case.rb @old_delivery_method)
activestorage/app/models/active-storage/blob.ts:75 _signedIdVerifier (blob.rb:140)
marcel/magic.ts:28 _type (magic.rb:13)
marcel/magic.ts:29 _mediatype (magic.rb:13)
marcel/magic.ts:30 _subtype (magic.rb:13)
mini-magick/configuration.ts:7 _graphicsmagick (configuration.rb:12)
mini-magick/configuration.ts:8 _cliPrefix (configuration.rb:23)
mini-magick/configuration.ts:9 _cliEnv (configuration.rb:33)
mini-magick/configuration.ts:10 _restrictedEnv (configuration.rb:43)
mini-magick/configuration.ts:11 _timeout (configuration.rb:51)
mini-magick/configuration.ts:12 _logger (configuration.rb:58)
mini-magick/configuration.ts:13 _tmpdir (configuration.rb:65)
mini-magick/configuration.ts:14 _errors (configuration.rb:73)
mini-magick/configuration.ts:15 _warnings (configuration.rb:78)
mini-magick/image.ts:50 _path (image.rb:131)
mini-magick/image.ts:51 _tempfile (image.rb:135)
mini-magick/image.ts:52 _info (image.rb:282)
mini-magick/image/info.ts:19 _path (image/info.rb:143)
mini-magick/image/info.ts:20 _info (image/info.rb @info)
mini-magick/tool.ts:29 _name (tool.rb:42)
mini-magick/tool.ts:30 _args (tool.rb:42)
mini-magick/tool.ts:31 _options (tool.rb @options)
rake/task-manager.ts:34 _tasks (task_manager.rb:168)
rake/task-manager.ts:35 _rules (task_manager.rb @rules)
rake/task-manager.ts:36 _scope (task_manager.rb @scope)
rake/task-manager.ts:37 _seed (task_manager.rb @seed)
thor/actions.ts:62 _sourceRoot (actions.rb:27)
tzinfo/format1/country-index-definition.ts:9 _descriptionDeduper (format1/country_index_definition.rb @description_deduper)
tzinfo/format1/timezone-index-definition.ts:6 _dataTimezones (format1/timezone_index_definition.rb:32)
tzinfo/format1/timezone-index-definition.ts:7 _linkedTimezones (format1/timezone_index_definition.rb:42)
tzinfo/format2/country-index-definition.ts:7 _countries (format2/country_index_definition.rb:29)
tzinfo/format2/timezone-definition.ts:10 _timezone (format2/timezone_definition.rb:41)
tzinfo/format2/timezone-index-definition.ts:6 _dataTimezones (format2/timezone_index_definition.rb:33)
tzinfo/format2/timezone-index-definition.ts:7 _linkedTimezones (format2/timezone_index_definition.rb:38)
solid-queue/processes/poller.ts:16 _thread (no Rails counterpart)
solid-queue/scheduler.ts:40 _thread (no Rails counterpart)
jbuilder/jbuilder.ts:41 _keyFormatter (jbuilder.rb @key_formatter)
jbuilder/jbuilder.ts:42 _ignoreNil (jbuilder.rb:129)
jbuilder/jbuilder.ts:43 _deepFormatKeys (jbuilder.rb:154)
```

## Acceptance criteria

- Every row above is gone from `pnpm parity:api:naming-shape --list`, each fixed per the rule cited above.
- Renamed members keep every caller and test compiling; `pnpm parity:changed` is green for each touched package.
- Split into per-package PRs within the LOC ceiling; each PR names this story.
