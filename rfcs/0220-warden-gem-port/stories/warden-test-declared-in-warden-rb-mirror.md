---
title: "Declare Warden::Test in the warden.rb mirror, not test/helpers.ts"
status: in-progress
updated: 2026-12-06
rfc: "0220-warden-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11182
claim: "2026-12-06T03:24:17Z"
assignee: "warden-test-declared-in-warden-rb-mirror"
blocked-by: null
closed-reason: null
---

## Context

trails#11173 seated `Warden::Test` as an exported plain-object module in `packages/warden/lib/test/helpers.ts`, because `pnpm parity:class-paths` pairs it from `rails-api.json`, which attributes `Warden::Test` to `test/helpers.rb`. Ruby defines `module Test` with its autoload list at `vendor/warden/v1.2.9/lib/warden.rb:16-20`; `test/helpers.rb:5`, `test/warden_helpers.rb:6` and `test/mock.rb:7` only reopen it. As a side effect `lib/test/mock.ts` and `lib/test/warden-helpers.ts` import `helpers.ts`, so loading either eagerly loads `Helpers`, which Ruby's autoload does not.

Tried in trails#11173: declaring `Test` in `namespaces.ts` drops the generated row (`--check --record` 17 → 16 rows); declaring it in `warden.ts` is TDZ, since `warden.ts` imports `test/warden-helpers.ts`, whose body seats `Test.WardenHelpers`.

## Acceptance criteria

- The Ruby manifest (or class-paths pairing) attributes `Warden::Test` to `warden.rb`, and `Test` is declared in the `warden.rb` mirror (`namespaces.ts`, the module skeleton), with its `Warden::Test` row generated there.
- `mock.ts`, `warden-helpers.ts` and `helpers.ts` read `Test` from that module; none imports another test/ module for it.
- `rbModName(Warden.Test) === "Warden::Test"` still holds; `pnpm parity:class-paths --check --package warden` green.
