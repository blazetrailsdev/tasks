---
title: "Port-order planner: topological model order from associations and concerns"
status: in-progress
updated: 2026-12-27
rfc: "0394-rails-app-migration-parity"
cluster: app-readiness
packages: [parity, app-parity]
deps: [app-migration-models-level, port-scaffold, app-migration-rails-api-readiness]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11913
claim: "2026-12-27T00:38:40Z"
assignee: "app-migration-port-order-planner"
blocked-by: null
closed-reason: null
---

## Context

RFC 0263 `port-scaffold` writes stubs at `rubyFileToTs` paths
(`packages/parity/lib/conventions.ts:326`, `rubyMethodToTs` at `:658`); RFC 0185
`ruby-ts-codegen` owns body generation. Neither says which model to port first.

## Acceptance criteria

- [ ] `trails-parity plan` topologically sorts models by `belongs_to` targets,
      `through:` chains, STI parents and included concerns; cycles are reported
      as groups to port together.
- [ ] Each step lists its stubs from `port-scaffold` (no second scaffold
      generator) and its unported Rails APIs from the readiness report.
- [ ] Bodies are not generated here; the plan links the 0185 generator once it
      ships.
- [ ] Verified on writebook: the order puts every `belongs_to` target before
      the model that declares it.
