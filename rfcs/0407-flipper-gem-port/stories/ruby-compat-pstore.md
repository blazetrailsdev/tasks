---
title: "ruby-compat: port PStore"
status: in-progress
updated: 2026-12-24
rfc: "0407-flipper-gem-port"
cluster: flipper-setup
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11793
claim: "2026-12-24T12:38:08Z"
assignee: "ruby-compat-pstore"
blocked-by: null
closed-reason: null
---

## Context

`Flipper::Adapters::PStore` is built on Ruby's `pstore`, which ruby-compat
does not have. Source: `vendor/ruby/v3.3.11/lib/pstore.rb` (736 lines, mostly
documentation). `Marshal` and `File` are already ported.

## Acceptance criteria

- [ ] `PStore` ported: `transaction` (read-only and read-write), `[]`, `[]=`,
      `fetch`, `delete`, `key?`, `keys`, `commit`, `abort`, `ultra_safe`.
- [ ] The 13 tests in `vendor/ruby/v3.3.11/test/test_pstore.rb` ported by
      name; any that needs a second process's heap is parked with a
      `PERMANENT-SKIP:` line.
