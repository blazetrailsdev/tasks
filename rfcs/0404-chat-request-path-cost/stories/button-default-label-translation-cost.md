---
title: "A button's default label throws and catches on each missing translation"
status: in-progress
updated: 2026-12-22
rfc: "0404-chat-request-path-cost"
cluster: forms
packages: [i18n, activemodel, actionview]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11725
claim: "2026-12-22T19:20:18Z"
assignee: "button-default-label-translation-cost"
blocked-by: null
closed-reason: null
---

## Context

`FormBuilder#submitDefaultValue` (`packages/actionview/lib/helpers/form-helper.ts:953`; Rails `vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/form_helper.rb:2681`) is 4.6% of busy CPU, 2.2% of it `Name#human`. Both walk a list of `:default` keys that the chat app does not define. `Fallbacks#translate` (`vendor/i18n/v1.14.8/lib/i18n/backend/fallbacks.rb:41`) throws for each miss, so the time is in `rbThrowObj`, building the `ArgumentError`, `humanize` and `except`.

Rails takes the same path, and `throw` there builds no backtrace. `i18n-translate-hot-path` (RFC 0381) already made the hit path cheap.

Measured on the first chat profile (RFC 0381, 2026-12-22; trails `fd602ef16f`, c7i.4xlarge, 25 users; shares are of busy web CPU, and two profiles agree within 0.6 points).

## Acceptance criteria

- [ ] The profile names what a miss costs: the error object, its stack, or the unwinding
- [ ] A miss that is caught inside i18n captures no stack trace
- [ ] `submitDefaultValue` is under 2.5% of busy CPU, or what is left is named with its Rails counterpart
- [ ] `scripts/bench/chat/run.sh`'s `PASS=cpu` (or a named micro-benchmark) is quoted before and after
- [ ] Behavior and the Rails citation are unchanged, and any fast path carries its `@perf` receipt
