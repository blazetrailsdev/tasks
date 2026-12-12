---
title: "devise-recoverable-case-sensitive-email-test-fails-on-mariadb"
status: done
updated: 2026-12-12
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11381
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/devise/test/integration/recoverable.test.ts:110-124` ("reset password
with email of different case should fail when email is NOT the list of case
insensitive keys") fails on the MariaDB lanes, on PR 11380 (run 48990559682) and
on `release/v0.1.0-alpha0.12` (run 48989529610), neither of which touches devise:

    expected 'http://www.example.com/users/sign-in' to deeply equal 'http://www.example.com/users/password'
    packages/devise/test/support/integration.ts:145

The test creates `Foo@Bar.com`, empties `Devise.caseInsensitiveKeys` and asks
for a reset with `foo@bar.com`, expecting "not found". The likely cause, not yet
confirmed by a local MariaDB run, is the column's collation: MariaDB's default
is case insensitive, so the lookup finds the user and redirects to sign-in.
Devise's own suite runs this test on SQLite. MariaDB runs on a PR only when the
diff touches adapter paths, so the PR that ported the test did not see it.

## Acceptance criteria

- The cause is confirmed against MariaDB.
- The test passes on SQLite, PostgreSQL and MariaDB with its name and its
  assertions unchanged, or devise's tests run on the adapter upstream uses.
- Other devise tests that assume case-sensitive comparison are checked the same
  way.
