---
title: "openapi: apply jbuilder deep_format_keys! to typed response shapes"
status: done
updated: 2026-12-04
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trails#11118
claim: "2026-12-04T21:54:47Z"
assignee: "openapi-imports-jbuilder-key-formatter"
blocked-by: null
closed-reason: null
---

## Context

`keyFormatted` in `packages/trails-tsc/lib/plugins/openapi.ts` still marks every jbuilder body untyped (with a warning) on any `deepFormatKeys` / `deepFormatKeysBang` call. In Rails, `deep_format_keys!` (`vendor/jbuilder/v2.14.1/lib/jbuilder.rb:149-156`) only changes `_format_keys` (`:326-335`), which formats the keys of hash and array values passed to `set!`, `extract!` and `merge!` (`:53-57`, `:267`, `:287-293`). It is scoped by `_scope` like the key formatter (`:352-359`).

## Acceptance criteria

- A literal `deepFormatKeysBang(true|false)` or `Jbuilder.deepFormatKeys(...)` is tracked the way the key formatter is: a scope saves and restores it, and a plain `partial!` shares it.
- With deep formatting on, the keys of an object-typed value's emitted schema properties go through the current key formatter, recursively.
- A non-literal argument still warns and leaves the body untyped.
- Tests in `packages/trails-tsc/test/plugins/openapi-formats.test.ts`.
