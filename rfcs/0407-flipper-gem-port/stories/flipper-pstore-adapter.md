---
title: "flipper: port the PStore adapter"
status: in-progress
updated: 2027-01-01
rfc: "0407-flipper-gem-port"
cluster: flipper-adapters
packages: ["flipper"]
deps: ["flipper-wrapping-adapters", "ruby-compat-pstore"]
deps-rfc: []
est-loc: 280
priority: null
pr: trails#12157
claim: "2027-01-01T10:21:38Z"
assignee: "flipper-pstore-adapter"
blocked-by: null
closed-reason: null
---

## Context

On ruby-compat's `PStore`. `adapter_builder_spec.rb` is here because it builds
a PStore adapter.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/adapters/pstore.rb` (240 lines)
- `spec/flipper/adapters/pstore_spec.rb` (17 lines, 40 examples)
- `spec/flipper/adapter_builder_spec.rb` (88 lines, 7 examples)
- `test/adapters/pstore_test.rb` (17 lines)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
- [ ] The write-failure example of `failover_spec.rb` (`:92-105`), left out of
      `flipper-wrapping-adapters`, ported and passing.
