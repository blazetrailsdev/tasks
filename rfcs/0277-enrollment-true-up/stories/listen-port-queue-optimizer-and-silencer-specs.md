---
title: "listen-port-queue-optimizer-and-silencer-specs"
status: draft
updated: 2026-12-11
rfc: "0277-enrollment-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#11344 ported `Listen::QueueOptimizer` (`packages/listen/lib/queue-optimizer.ts`) and `Listen::Silencer` (`packages/listen/lib/silencer.ts`) from `vendor/listen/v3.9.0/lib/listen/queue_optimizer.rb` and `silencer.rb`, but not their specs. Both are parked with test-file-only CONVERGEABLE rows in `packages/listen/parity.config.ts`. `QueueOptimizer#_calculate_add_remove_difference` now checks `config.exist?` (`queue_optimizer.rb:79`), and no unit test covers it.

## Acceptance criteria

- Port `spec/lib/listen/queue_optimizer_spec.rb` (7 examples) and `spec/lib/listen/silencer_spec.rb` with Rails test names verbatim.
- Delete both test-file-only rows from `packages/listen/parity.config.ts`.
