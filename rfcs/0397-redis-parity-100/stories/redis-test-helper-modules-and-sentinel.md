---
title: "redis-test-helper-modules-and-sentinel"
status: in-progress
updated: 2026-12-22
rfc: "0397-redis-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11699
claim: "2026-12-22T04:24:31Z"
assignee: "redis-himport-tests"
blocked-by: null
closed-reason: null
---

# redis: port Helper::Modules, Helper::DistributedModules and Helper::Sentinel

## Context

trails#11638 ported `Helper::Generic`, `Client` and `Distributed` from `vendor/redis/v6.1.1/test/helper.rb`. The other helpers are not ported: `Helper::Modules` (helper.rb:246, with `MODULES_PORT` at :28), `Helper::Sentinel` (:258) and `Helper::DistributedModules` (:325), plus `Helper#silent` (:59). The modules and sentinel test files need them.

## Acceptance criteria

- [ ] `packages/redis/test/helper.ts` exports `Modules`, `DistributedModules` and `Sentinel`, mirroring helper.rb, including `MODULES_PORT` and the sentinel constants and builders.
- [ ] The first modules or sentinel test port uses them.
