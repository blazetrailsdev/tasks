---
title: "flipper: port Instrumented, Failover, Failsafe, DualWrite and OperationLogger"
status: in-progress
updated: 2026-12-30
rfc: "0407-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps:
  - flipper-shared-adapter-tests
  - ci-test-comparison-passes-extra-test-paths
deps-rfc: []
est-loc: 640
priority: null
pr: trails#12092
claim: "2026-12-30T21:07:27Z"
assignee: "flipper-chain"
blocked-by: null
closed-reason: null
---

## Context

Each `rescue *@errors` must wrap an awaited call, or a rejected promise gets
past `Failsafe` and `Failover`. `failover_spec.rb` raises
`Redis::ConnectionError` and `Dalli::NetworkError`, so `@blazetrails/redis`
and `@blazetrails/dalli` are dev dependencies from here on; no server is
needed. Its write-failure example raises `PStore::Error`
(`failover_spec.rb:92-105`) and moves to `flipper-pstore-adapter`.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/adapters/instrumented.rb` (198 lines)
- `lib/flipper/adapters/failover.rb` (100 lines)
- `lib/flipper/adapters/failsafe.rb` (88 lines)
- `lib/flipper/adapters/dual_write.rb` (75 lines)
- `lib/flipper/adapters/operation_logger.rb` (66 lines)
- `spec/flipper/adapters/failover_spec.rb` (164 lines, 120 examples)
- `spec/flipper/adapters/failsafe_spec.rb` (61 lines, 56 examples)
- `spec/flipper/adapters/dual_write_spec.rb` (87 lines, 51 examples)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
- [ ] A trails test has an adapter that rejects (not throws) and shows
      `Failover` and `Failsafe` catching it.
