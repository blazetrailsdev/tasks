---
title: "excluding-inline-subquery-ignores-all-but-the-first-relation"
status: in-progress
updated: 2026-12-28
rfc: "0469-active-record-silent-wrong-answers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11988
claim: "2026-12-28T14:18:44Z"
assignee: "0469-active-record-silent-wrong-answers-691b"
blocked-by: null
closed-reason: null
---

## Context

Rails' `excluding` folds every relation argument into one id list, `records + relations.flat_map(&:ids)` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation/query_methods.rb:1603-1620`).

`excludingBang` (`packages/activerecord/lib/relation/query-methods.ts`) parks a `DeferredIdsNotIn` holding every relation and the literal ids, and the load path materializes all of them. Its inline subquery is built from `deferredRelations[0]` only. Wherever the inline form is rendered (`toSql`, or the relation nested as a subquery), `excluding(q1, q2)` ignores `q2` and `excluding(q1, record)` ignores `record`, so excluded rows are kept with no error. Found in review of trails#11525; it predates that PR.

## Acceptance criteria

- [ ] The inline form of `excluding(q1, q2)` and `excluding(q1, record)` excludes the ids of every argument, for single and composite primary keys.
- [ ] A trails test nests each as a subquery of another relation, checks the rows, and fails on the old code.
