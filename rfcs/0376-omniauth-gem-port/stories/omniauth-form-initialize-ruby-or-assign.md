---
title: "omniauth: Form#initialize defaults use ||= truthiness, not ??="
status: in-progress
updated: 2026-12-20
rfc: "0376-omniauth-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: trails#11603
claim: "2026-12-20T00:10:16Z"
assignee: "omniauth-failure-endpoint-strategy-examples"
blocked-by: null
closed-reason: null
---

## Context

`packages/omniauth/lib/form.ts` (the `Form` constructor) fills its defaults with `options.title ??= ...`, `options.headerInfo ??= ...` and `options.method ??= ...`. Ruby uses `||=` (`vendor/omniauth/v2.4.2/lib/omniauth/form.rb:8-10`). That replaces a stored `false` as well as `nil`, and `??=` keeps a `false`.

## Acceptance criteria

- [ ] The three defaults use Ruby truthiness: replace the value when `!rtest(options.x)`.
- [ ] A test with `title: false` renders the default title.
