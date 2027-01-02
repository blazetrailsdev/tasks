---
title: "paper-trail's encryption test flakes when random ciphertext spells XYZ"
status: in-progress
updated: 2027-01-02
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: trails#12209
claim: "2027-01-02T10:11:51Z"
assignee: "build-views-strict-locals-render-test-nears-its-timeout"
blocked-by: null
closed-reason: null
---

## Context

Active Record PostgreSQL Tests (2) failed on trails#12075 (run 52822617876, job 163512594612),
a PR that changes only the README of paper-trail:

```text
packages/paper-trail/test/support/shared-examples/active-record-encryption.ts:44
Version > with jsonb columns > when ActiveRecord Encryption is enabled > is versioned with encrypted values
AssertionError: expected '{"name":["Tomato","Avocado"],"supplie…' not to contain 'XYZ'
```

The supplier was encrypted. The random base64 `at` of one value was `0UNApXYZqQUFgZME5J3NGQ==`,
which contains `XYZ`. The test asserts that the plaintext `"XYZ"` is not in the JSON of
`object` (line 34) and `object_changes` (line 44), and any `p`, `iv` or `at` can spell three
base64 characters. The gem's shared example has the same flaw
(`vendor/paper-trail/v17.0.1/spec/support/shared_examples/active_record_encryption.rb:19,29,41`).

## Acceptance criteria

- [ ] The assertions cannot fail on random ciphertext, for example because the new supplier
      holds a character base64 does not use.
- [ ] The test still fails when `supplier` is versioned in plain text.
- [ ] The test name is unchanged, and the assertions stay the ones the gem makes.
