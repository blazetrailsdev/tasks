---
title: "dalli: enroll in the parity gates redis is enrolled in"
status: done
updated: 2026-12-14
rfc: "0158-activesupport-assertion-surfaced-port-bugs"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: 100
pr: trails#11417
claim: "2026-12-13T23:26:08Z"
assignee: "activesupport-time-to-datetime-start-and-to-time"
blocked-by: null
closed-reason: null
---

## Context

trails#11329 enrolled `dalli` only in `rubyCompatCalls` (`parity.config.ts`). The sibling gem port `redis` (trails#11328) is also enrolled in `protocolDefinition`, `protocolCall`, `namingShape` and `callArgsNaming`, and in `arm-throw-mark.ts`, `extra-surface-mark.ts` and `lint-inlined-from.ts`.

## Acceptance criteria

- `dalli` is enrolled in the same gate sets as `redis`.
- Every finding the enrollment surfaces is converged toward dalli v5.5.0 or carries a receipt; no mark is raised for new code.
