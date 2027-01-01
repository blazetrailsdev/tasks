---
title: "Ruby API extractor reads method definitions inside conditionals"
status: closed
updated: 2027-01-01
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Done: parity:api reports connection-pool 43/43, fork.rb 2/2, and fork.ts carries no receipt. Checked on trails 00ffb1e3a4, 2027-01-01."
---

## Context

`vendor/connection_pool/v3.0.3/lib/connection_pool/fork.rb` defines `ConnectionPool.after_fork` and `ForkTracker#_fork` inside `if Process.respond_to?(:fork)`. The Ruby API extractor (`packages/parity/lib/api-compare/`) does not read a `def` nested in a conditional. So parity:api reports both as missing (connection-pool 38/40), even though `packages/connection-pool/lib/fork.ts` ports both arms (trails#11327).

## Acceptance criteria

- The Ruby extractor records methods defined inside a top-level or module-body `if`/`unless`, attributed to the enclosing module or class.
- connection-pool's parity:api reaches 40/40 without any receipt.
- Any other package whose count changes is checked, and its marks are tightened.
