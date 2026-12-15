---
title: "MariaDB: json-attribute.test.ts fails with SAVEPOINT active_record_1 does not exist"
status: draft
updated: 2026-12-15
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/activerecord/test/cases/json-attribute.test.ts` (ported to main by trails#11466, d0da32aca2) fails on the MariaDB lane: 30 tests raise `SAVEPOINT active_record_1 does not exist`, including in the harness's isolated re-run. Main's PR CI for #11466 did not run MariaDB, so the red first surfaced on later PRs that do (e.g. trails#11471, run 49656421909 job 152943862290, Active Record MariaDB Tests (3)).

Rails: `vendor/rails/v8.1.4.1/activerecord/test/cases/json_attribute_test.rb` and its shared `json_shared_test_cases.rb`.

## Acceptance criteria

- Find why the transactional-fixture savepoint is gone on MariaDB (likely an implicit commit from DDL in the test setup, or a missing adapter guard Rails has).
- Converge to the Rails shape; `json-attribute.test.ts` passes on the MariaDB lane with no skips beyond Rails' own.
