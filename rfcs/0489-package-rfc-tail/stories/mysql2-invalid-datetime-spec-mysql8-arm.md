---
title: "Port the MySQL 8 arm of the invalid DATETIME spec"
status: in-progress
updated: 2027-01-01
rfc: "0489-package-rfc-tail"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#12189
claim: "2027-01-01T21:21:51Z"
assignee: "actionmailbox-controller-tests-run-integration-test-callbacks"
blocked-by: null
closed-reason: null
---

## Context

The port of the gem's "should raise an error given an invalid DATETIME" keeps only one of the spec's two arms.

- Gem: `vendor/mysql2/0.5.6/spec/mysql2/statement_spec.rb:484-492` branches on `@client.info[:version] < "8.0"`. Below 8.0 the query raises `Mysql2::Error`; otherwise the row is `{ "bad_datetime" => nil }`.
- trails: `packages/mysql2/test/statement.test.ts:441-453` has no version branch and always expects the raise.

Against `mysql:8` the trails test fails ("expected function to throw an error, but it didn't"), seen while verifying trails#11709. MariaDB 11 takes the first arm, so CI does not show it: the `mysql-tests` lane is disabled in `scripts/ci/plan.mjs`.

Converged shape: the same `if (client.info().version < "8.0")` string comparison, the raise in the first arm, `toEqual({ bad_datetime: null })` on the first row in the else arm.

## Acceptance criteria

- The test has both arms of `statement_spec.rb:485-491`, in the gem's order and under the same test name.
- It passes against `mariadb:11` and `mysql:8`.
