---
title: "Seat Warden::Test's Ruby path in warden's generated constants"
status: in-progress
updated: 2026-12-05
rfc: "0220-warden-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11173
claim: "2026-12-05T22:26:24Z"
assignee: "warden-strategy-run-awaits-async-authenticate"
blocked-by: null
closed-reason: null
---

## Context

warden's generated `packages/warden/lib/constants.generated.ts` seats `Warden::Test::WardenHelpers`, `Helpers`, `Mock` and `Mock::Session`, but there is no row for the `Warden::Test` module itself (`vendor/warden/*/lib/warden/test/helpers.rb:4-5`, `module Warden; module Test`). `Warden.Test` is a hand-written plain object in `packages/warden/lib/namespaces.ts`, so `rbModName(Warden.Test)` does not answer `"Warden::Test"`. Noted in trails#11150's body.

## Acceptance criteria

- `Warden.Test` carries the Ruby path `Warden::Test` through the generated constants table (`pnpm parity:class-paths --package warden`), with no hand-written `defineConstants`.
- A test asserts `rbModName(Warden.Test) === "Warden::Test"`.
