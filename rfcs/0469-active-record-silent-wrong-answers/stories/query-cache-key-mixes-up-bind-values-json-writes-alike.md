---
title: "The query cache key mixes up bind values that JSON writes alike"
status: in-progress
updated: 2026-12-29
rfc: "0469-active-record-silent-wrong-answers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12032
claim: "2026-12-29T18:15:51Z"
assignee: "query-cache-key-mixes-up-bind-values-json-writes-alike"
blocked-by: null
closed-reason: null
---

## Context

`sqlCacheKey`
(`packages/activerecord/lib/connection-adapters/abstract/query-cache.ts:464-474`)
builds the query cache key with `JSON.stringify([sql, values])`. JSON gives some
different bind values the same text, so inside `Model.cache` a query can answer
the rows of another one:

- the bigint `5n` and the String `"5n"` (the replacer writes a bigint as
  `"5n"`);
- `NaN`, `Infinity`, `-Infinity` and `nil`, all written as `null`.

Checked by comparing the generated keys, which are equal. trails#12000 fixed the
same fault for a Symbol bind and left these.

Rails keys on the Array itself, `key = binds.empty? ? sql : [sql, binds]`
(`activerecord/lib/active_record/connection_adapters/abstract/query_cache.rb:288,306`),
so `Hash` lookup compares the binds with `eql?`.

Converged shape: two keys are equal only when the SQL is equal and each bind is
`eql?` to its counterpart, such as a type tag on every value JSON does not write
apart.

## Acceptance criteria

- `5n` and `"5n"`, and `NaN`, `Infinity`, `-Infinity` and nil, each have their own
  query cache entry.
- "the query cache key" in `packages/activerecord/test/cases/query-cache.trails.test.ts`
  covers them, and the new cases fail before the change.
