---
title: "build-rails-error-manifest fails on Rails 8.1.4.1's bare raise in json/encoding.rb"
status: closed
updated: 2027-01-01
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Duplicate of bare-raise-scan-throws-on-raise-inside-class-level-block, which takes over its criteria in tasks#504."
---

## Context

`scripts/build-rails-error-manifest.ts:142` throws when a vendored file has a
bare raise outside a method. Run where `vendor/rails` is populated, it fails:

    vendor/rails/v8.1.4.1/activesupport/lib/active_support/json/encoding.rb: bare raise of SystemStackError outside any method

Rails 8.1.4.1 has `raise SystemStackError if count == 0` at `json/encoding.rb:175`.
`pnpm lint` runs this script, so it fails in a local checkout with `vendor/`.
CI's lint jobs were green on `main` at the time, apparently because they run
without `vendor/`; that was not confirmed.

## Acceptance criteria

- The script completes on vendored Rails 8.1.4.1, and `pnpm lint` runs locally
  with `vendor/` present.
- The raise at `json/encoding.rb:175` is recorded under the method or class-level
  owner that the rule can use, not skipped silently.
