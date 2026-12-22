---
title: "flipper: port the PStore adapter"
status: draft
updated: 2026-12-22
rfc: "0000-flipper-gem-port"
cluster: flipper-adapters
packages: ["flipper"]
deps: ["flipper-shared-adapter-tests", "ruby-compat-pstore"]
deps-rfc: []
est-loc: 210
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

On ruby-compat's `PStore`.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/adapters/pstore.rb` (240 lines)
- `spec/flipper/adapters/pstore_spec.rb` (17 lines, 40 examples)
- `test/adapters/pstore_test.rb` (17 lines)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
