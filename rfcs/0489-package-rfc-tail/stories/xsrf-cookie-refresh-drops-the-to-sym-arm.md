---
title: "xsrf-cookie-refresh-drops-the-to-sym-arm"
status: draft
updated: 2026-12-27
rfc: "0489-package-rfc-tail"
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

Uncovered by `compare-a-set-accessor-with-its-ruby-writer`, which compares the two halves of a get/set pair apart.

`Configuration#xsrf_cookie_refresh`: `packages/inertia/lib/configuration.ts:285` against `vendor/inertia_rails/v3.24.0/lib/inertia_rails/configuration.rb:189`. The port drops `value = value.to_sym if value.respond_to?(:to_sym)` (`:191`) and adds a `typeof value === "string"` ternary to the error message, which Ruby builds with `value.inspect` (`:195`). A value that is already a symbol string (`":lax"`) is refused.

## Acceptance criteria

- The getter converts with ruby-compat's `toSym` where the value responds to it, and the message is built with `rbInspect`.
- `pnpm parity:api:arms:report` no longer lists the pair.
