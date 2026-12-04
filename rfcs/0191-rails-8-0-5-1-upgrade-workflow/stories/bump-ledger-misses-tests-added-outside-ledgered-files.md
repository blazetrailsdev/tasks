---
title: "Bump ledger misses upstream tests added outside its ledgered files"
status: in-progress
updated: 2026-12-04
rfc: "0191-rails-8-0-5-1-upgrade-workflow"
cluster: tooling
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11108
claim: "2026-12-04T17:45:11Z"
assignee: "bump-ledger-misses-tests-added-outside-ledgered-files"
blocked-by: null
closed-reason: null
---

## Context

The rails v8.0.2 → v8.0.5.2 bump ledger
(`vendor/rails/bump-ledger/reports/rails-v8.0.2-v8.0.5.2.2026-11-22.json`)
listed 28 upstream test changes in 5 activestorage test files. Upstream also
added 48 tests to 11 other test files (for example
`service/disk_service_test.rb` "path_for raises InvalidKeyError for basic
traversal"), and the ledger has no row for any of them. The generated
burn-down story (`rails-8-0-5-2-activestorage`) therefore never asked for them,
closed as done, and the security fixes shipped without their tests
(`port-rails-8-0-5-2-activestorage-security-tests`).

The generator says "added tests the test comparer already matches are
omitted". These were not matched, so the omission is somewhere else: either the
ledger's test diff covers only test files whose lib files changed, or it diffs
a subset of files.

## Acceptance criteria

- [ ] The cause is found and stated in the PR
- [ ] Regenerating the v8.0.2 → v8.0.5.2 ledger lists every test added upstream
      in any test file, including the 48 activestorage tests above
- [ ] A test in the ledger tooling covers a test added to a file with no lib
      change
- [ ] Other packages are checked for the same gap; any missed tests are filed
