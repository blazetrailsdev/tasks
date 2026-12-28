---
title: "transformKeys Map overload types its block string→string; Ruby yields and returns any key"
status: draft
updated: 2026-09-14
rfc: "0082-ruby-ts-idiom-conversion-classes"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`transformKeys` now has a `Map` overload generic over the key and returned-key types
(`packages/activesupport/lib/hash-utils.ts:259`). Its reason for existing has not followed:
`EncryptedQuery.processArguments`
(`packages/activerecord/lib/encryption/extended-deterministic-queries.ts:50-59`) still casts its
Rails-shaped block `as (key: string) => string` and its argument `as Map<string, unknown>`. Rails maps
an Array key to `key.map(&:to_s)` there
(`activerecord/lib/active_record/encryption/extended_deterministic_queries.rb`).

## Acceptance criteria

- `extended-deterministic-queries.ts` calls `transformKeys` with no cast on the block or the result.
