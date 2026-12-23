---
title: "sendOrRead: what is left after the first fix"
status: in-progress
updated: 2026-12-23
rfc: "0404-chat-request-path-cost"
cluster: copies
packages: [activesupport]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11739
claim: "2026-12-23T01:45:10Z"
assignee: "delegation-send-or-read-second-pass"
blocked-by: null
closed-reason: null
---

## Context

`sendOrRead` (`packages/activesupport/lib/delegation.ts`) is still 1.7% of busy CPU inclusive after `delegation-send-or-read-fast-path` (RFC 0381), with `decide` and `resolve` beside it. A Rails `delegate` compiles to a direct call. `OrderedOptions`' `_get` (`packages/activesupport/lib/ordered-options.ts`) is another 0.5%, mostly config reads through a delegator.

Measured on the first chat profile (RFC 0381, 2026-12-22; trails `fd602ef16f`, c7i.4xlarge, 25 users; shares are of busy web CPU, and two profiles agree within 0.6 points).

## Acceptance criteria

- [ ] The profile names the delegators that still reach `decide` on a repeat call
- [ ] A delegator whose target shape has not changed does not decide again
- [ ] `sendOrRead` is under 1% of busy CPU, or what is left is named
- [ ] `scripts/bench/chat/run.sh`'s `PASS=cpu` (or a named micro-benchmark) is quoted before and after
- [ ] Behavior and the Rails citation are unchanged, and any fast path carries its `@perf` receipt
