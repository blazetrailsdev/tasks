---
title: "insert-all-builder-delegates-timestamp-readers"
status: closed
updated: 2026-12-28
rfc: "0296-activerecord"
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
closed-reason: "DUPLICATE: insert-all-builder-delegates-timestamps-and-connection covers the same two delegates of insert_all.rb:228, and connection"
---

## Context

Reported as `unported` by `ownerLacksPort` once it follows ancestors in other files (`app-migration-owner-status-follows-ancestors-in-other-files`).

`vendor/rails/v8.1.4.1/activerecord/lib/active_record/insert_all.rb:228` delegates seven names of `InsertAll::Builder` to `insert_all`. `packages/activerecord/lib/insert-all.ts:422` (`Builder`) has `skipDuplicates`, `updateDuplicates`, `keys` and `primaryKeys`, but not `keys_including_timestamps` or `record_timestamps?`. Its bodies read `this._insertAll.keysIncludingTimestamps()` (`columnsList`, `valuesList`) and `this._insertAll.recordTimestamps()` (`touchModelTimestampsUnless`) instead of the delegated member Rails calls. An adapter's `buildInsertSql(insert)` cannot call either on the builder.

## Acceptance criteria

- [ ] `Builder` has both delegated members, under the names the conventions table gives.
- [ ] `columnsList`, `valuesList` and `touchModelTimestampsUnless` call the delegated members where Rails does.
- [ ] `parity:api` no longer lists either name in `unportedOwners` for `ActiveRecord::InsertAll::Builder`.
