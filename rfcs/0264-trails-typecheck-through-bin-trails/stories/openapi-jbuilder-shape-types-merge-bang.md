---
title: "openapi: type jbuilder merge! in response shapes"
status: done
updated: 2026-12-05
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11132
claim: "2026-12-05T02:58:56Z"
assignee: "break-trails-tsc-activerecord-cli-reference-cycle"
blocked-by: null
closed-reason: null
---

## Context

`jbuilderShape` in `packages/trails-tsc/lib/plugins/openapi.ts` returns untyped for any `json.mergeBang(...)` call (it falls through the `name.endsWith("Bang")` arm), so a jbuilder body that uses `merge!` gets no response schema. Rails' `merge!` (`vendor/jbuilder/v2.14.1/lib/jbuilder.rb:265-268`) merges a Hash, Array or Jbuilder into `@attributes` after `_format_keys` (`:326-336`), via `_merge_values` (`:375-386`).

## Acceptance criteria

- `json.mergeBang(value)` with an object-typed value adds that value's properties to the current members (keys through `_key` and, when deep formatting is on, through `formatKeys`); an array-typed value at the top of an empty body becomes the items shape.
- A value whose type is a class instance or not statically shaped still leaves the body untyped.
- Tests in `packages/trails-tsc/test/plugins/openapi-formats.test.ts`.
