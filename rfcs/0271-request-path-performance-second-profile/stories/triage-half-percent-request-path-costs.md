---
title: "Four request-path sites at about half a percent of CPU each are fixed or filed"
status: done
updated: 2026-12-03
rfc: "0271-request-path-performance-second-profile"
cluster: framework
packages: [actionpack, activerecord, activemodel, ruby-compat]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11060
claim: "2026-12-03T18:16:54Z"
assignee: "callbacks-catch-frame-per-run-callbacks-measurement"
blocked-by: null
closed-reason: null
---

## Context

The 2026-12-02 profile (trails `f8fb864232`, RFC Motivation) shows four sites
that each cost about half a percent of busy CPU on every request and were not
read closely enough to size:

| Site                                                                                                                 | CPU   | Allocation |
| -------------------------------------------------------------------------------------------------------------------- | ----- | ---------- |
| `constantize` → `constGet` from `controllerClassFor`, under `actionEncodingTemplate`                                 | 0.35% |            |
| `Hash#eachValue` from `PoolManager#eachPoolConfig` and `eachConnectionPool`, run by the query cache's executor hooks | 0.55% | 1.3 KB/req |
| `Comparable#cmp` from `ActiveModel::Type::Helpers::Numeric#cast`                                                     | 0.44% |            |
| `Hash#toH` from `ActionDispatch::Response#toA`                                                                       | 0.42% |            |

## Acceptance criteria

- [ ] Each row is read against its Rails body and either fixed in this PR, with
      a before and after, or filed as its own story in this RFC with the
      trails and Rails `file:line`.
- [ ] A row whose cost is Rails' own shape, with nothing trails adds, is
      recorded as such in the PR body and gets no story.
- [ ] No fix adds a cache Rails does not have without a `@perf` tag.
