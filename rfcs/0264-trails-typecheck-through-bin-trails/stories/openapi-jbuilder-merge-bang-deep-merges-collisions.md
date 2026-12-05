---
title: "openapi: jbuilder merge! deep-merges a colliding key"
status: done
updated: 2026-12-05
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11134
claim: "2026-12-05T03:57:45Z"
assignee: "openapi-jbuilder-merge-bang-deep-merges-collisions"
blocked-by: null
closed-reason: null
---

## Context

`jbuilderShape`'s `mergeBang` arm (`packages/trails-tsc/lib/plugins/openapi.ts`, trails#11132) declines a merged key that already exists in the body. Rails' `_merge_values` (`vendor/jbuilder/v2.14.1/lib/jbuilder.rb:302-314`) deep-merges two Hashes (`current_value.deep_merge(updates)`, `:309-310`): a colliding key whose old and new values are both hashes is merged recursively, and any other collision takes the new value.

## Acceptance criteria

- When `json.mergeBang(value)` hits a key already in the body, the result follows `deep_merge`: two object shapes merge recursively, and any other collision takes the merged value's shape.
- The `/bolts/clash` fixture in `packages/trails-tsc/test/plugins/openapi-formats.test.ts` is typed, with the merged shape asserted.
