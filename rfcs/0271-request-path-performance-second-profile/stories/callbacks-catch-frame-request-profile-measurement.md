---
title: "Measure the before-sequence catch frame on the request profile; keep it or revert it"
status: draft
updated: 2026-12-04
rfc: "0271-request-path-performance-second-profile"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#11089 shipped the frame-per-`before`-sequence design before its required measurement. `CallbackSequence#invokeBefore` (`packages/activesupport/lib/callbacks.ts`; Rails `activesupport/lib/active_support/callbacks.rb:558-560`) opens a `kernelCatchFrame` when it has two or more `before` callbacks. `defaultTerminator` (`callbacks.rb:664-673`) then catches with `kernelCatchFramed` (`packages/ruby-compat/lib/kernel-catch.ts`). The new `if` arm carries `@inventedArm if` and `@perf 1000ns`, both `CONVERGEABLE callbacks-catch-frame-per-run-callbacks-measurement`. That story was closed by the PR's merge with its measurement criterion unmet.

A plain-node microbenchmark (not the load rig) showed:

| before callbacks | old (ns, B) | framed (ns, B) |
| ---------------- | ----------- | -------------- |
| 1                | 1125, 2233  | 1225, 2297     |
| 3                | 2399, 4698  | 1410, 2745     |
| 6                | 3507, 8394  | 1332, 3418     |

That is about 1.1 µs and 1.2 KB saved for each `before` callback after the first.

## Acceptance criteria

- [ ] Measure bytes and time per request with and without the frame on the RFC 0271 request profile (`scripts/bench/conduit/run.sh`, `PASS=alloc`, 4,000 users), covering the executor's `run`/`complete` chains and `process_action`.
- [ ] If the frame saves at least 12.5 KB per request, retarget the `@perf` / `@inventedArm` receipts at this story with the measured number. Otherwise, close `callbacks-terminator-catch-without-context-copy` `FALSIFIED:` with the measurement. Then revert the frame: delete `kernelCatchFrame` / `kernelCatchFramed`, and restore `invokeBefore` to Rails' bare `@before&.each` and the terminator to `kernelCatch`.
