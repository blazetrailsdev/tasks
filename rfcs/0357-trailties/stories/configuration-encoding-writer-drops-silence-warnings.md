---
title: "Configuration#encoding= drops silence_warnings"
status: draft
updated: 2026-12-28
rfc: "0357-trailties"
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

Found while comparing `set` accessors with their Ruby writers (trails#11967).

`Application::Configuration#encoding=` (`vendor/rails/v8.1.4.1/railties/lib/rails/application/configuration.rb:387`) sets `Encoding.default_external` and `default_internal` inside `silence_warnings do … end`. The port (`packages/trailties/lib/application/configuration.ts:600`) sets both with no block, although `silenceWarnings` is ported at `packages/activesupport/lib/core-ext/kernel/reporting.ts:4`. The skeleton row reads `ref:silence_warnings` against an empty body.

## Acceptance criteria

- `set encoding` assigns `_encoding`, then sets both defaults inside `silenceWarnings(() => { … })`, in Rails' order.
- The parameter keeps the Rails name `value`, and the configuration tests still pass.
