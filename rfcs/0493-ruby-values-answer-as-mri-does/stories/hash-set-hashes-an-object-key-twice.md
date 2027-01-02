---
title: "Hash#set hashes an object key twice, so a query cache hit hashes its key three times"
status: in-progress
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: native-js-and-speed
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12200
claim: "2027-01-02T01:12:30Z"
assignee: "active-record-methods-take-a-ruby-compat-hash"
blocked-by: null
closed-reason: null
---

## Context

Since trails#12032 the query cache keys on `[sql, binds]` in a ruby-compat `Hash`, as Rails does
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/query_cache.rb:288,306`).
A microbenchmark with three binds and stand-in attributes put building the key and one cache hit at
about 12.5µs, against 2.5µs for the old JSON string key.

A hit is `delete` then `set`, and hashes the whole key three times:

- `Hash#delete` hashes it in `hashStlikeLookup` (`packages/ruby-compat/lib/hash.ts:1451`).
- `Hash#set` (`hash.ts:1380`) hashes it in `hashStlikeLookup`, then again with `rbHash(key)`.

`rbHash` (`packages/ruby-compat/lib/rb-hash.ts:20`) walks the SQL a character at a time, and formats
a new `class:Name` string for each class it meets. MRI computes the hash once per `st` operation and
passes it on (`do_hash`, `vendor/ruby/v3.3.11/st.c`).

## Acceptance criteria

- `Hash#set` with an object key computes `rbHash` once.
- The time per query cache hit is benched before and after with real `QueryAttribute` binds, and the numbers are in the PR.
- `hash.trails.test.ts`, `rb-hash.trails.test.ts` and "the query cache key" still pass.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running a local build that has the same code. Where this note and the text above disagree, this note is current.

The first `set` of an object key calls its `hash` twice. The two calls are at `hash.ts:1420` (through `hashStlikeLookup`, `:1510`) and `:1422`.
