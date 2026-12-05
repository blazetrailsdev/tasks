---
title: "verify_wildcard on an empty SAN raises NoMethodError, not TypeError"
status: in-progress
updated: 2026-12-05
rfc: "0274-ruby-compat-differential-fuzzing"
cluster: divergences
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trails#11157
claim: "2026-12-05T12:24:21Z"
assignee: "live-include-module-sites-after-module-super-conversion"
blocked-by: null
closed-reason: null
---

## Context

`OpenSSL::SSL.verify_wildcard` (`vendor/ruby/v3.3.11/ext/openssl/lib/openssl/ssl.rb:341-357`)
with an empty SAN component splits to `[]` and raises `NoMethodError`
(`undefined method 'length' for nil`) at `:353`. `verifyWildcard`
(`packages/ruby-compat/lib/openssl.ts:389`) reaches the same line and raises a
JS `TypeError`. compat-fuzz `ssl-verify-wildcard` records the difference with
`CONVERGEABLE ruby-compat-nil-receiver-raises-no-method-error`. The operator
declined to rule it PERMANENT on 2026-12-04.

## Acceptance criteria

- [ ] A method read off a Ruby `nil` at a ported call site raises ruby-compat's
      `NoMethodError` with MRI's message. Settle the mechanism with the
      operator first (a guard at the call site, or a ruby-compat accessor).
- [ ] The `permanent` entry in `fuzz/specs/ssl-verify-wildcard.ts` is deleted.
