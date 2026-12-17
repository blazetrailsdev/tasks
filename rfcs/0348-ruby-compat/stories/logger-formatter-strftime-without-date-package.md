---
title: "logger-formatter-strftime-without-date-package"
status: draft
updated: 2026-12-17
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/ruby-compat/lib/logger/formatter.ts:40` reads `TEMPORAL_METHOD_TABLE.Date.strftime`, which only `@blazetrails/date` seats. Ruby's `Logger::Formatter#format_datetime` calls `Time#strftime`, which is core (`vendor/ruby/v3.3.11/lib/logger/formatter.rb`). So a ruby-compat consumer that logs without importing `@blazetrails/date` (dalli, mini-magick standalone) raises `TypeError: Cannot read properties of undefined (reading 'strftime')`. trails#11518 worked around it in the dalli and mini-magick tests with `import "@blazetrails/date"`.

## Acceptance criteria

- [ ] `Logger#warn` / `#debug` format a datetime with only `@blazetrails/ruby-compat` loaded.
- [ ] The test-only `@blazetrails/date` imports in dalli and mini-magick tests are removed, and both still pass in the `runtime` vitest project.
