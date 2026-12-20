---
title: "hashie: add 1 missing API members in extensions/stringify_keys.rb"
status: in-progress
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: hashie-api
packages:
  - "hashie"
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11602
claim: "2026-12-19T23:55:45Z"
assignee: "autorun-nested-describe-resolves-registered-spec-type"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package hashie --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `extensions/stringify_keys.rb → extensions/stringify-keys.ts`
  - stringify_keys_recursively! → stringifyKeysRecursivelyBang

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package hashie --missing` no longer lists any of them.
