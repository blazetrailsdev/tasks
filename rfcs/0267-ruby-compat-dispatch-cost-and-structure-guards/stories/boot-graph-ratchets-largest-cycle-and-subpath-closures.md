---
title: "boot-graph holds ruby-compat's largest import cycle and three subpath closures"
status: in-progress
updated: 2026-12-01
rfc: "0267-ruby-compat-dispatch-cost-and-structure-guards"
cluster: guards
packages: [scripts, ruby-compat]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#10991
claim: "2026-12-01T22:48:51Z"
assignee: "boot-graph-ratchets-largest-cycle-and-subpath-closures"
blocked-by: null
closed-reason: null
---

## Context

`scripts/boot-graph/measure.mts` fails CI only when the app-boot count of ruby-compat modules exceeds `baseline.json`. That count is 211 of 212 modules, so it cannot see the package's layering degrade. `scc-map.json` already records the strongly connected components.

The largest component was 29 modules on 2026-10-13 (RFC 0192 § "Why 54 and not 5 is the realistic floor") and is 34 on trails `b93373ccb0`. `@blazetrails/ruby-compat/range` loaded 54 modules then and loads 75 now.

## Acceptance criteria

- [ ] `baseline.json` records the size of ruby-compat's largest component and the module count loaded by `@blazetrails/ruby-compat/range`, `/rb-equal` and `/hash`.
- [ ] CI fails when any of the four rises. They are only-shrink: `--write` lowers a mark and refuses to raise one.
- [ ] `scripts/boot-graph/README.md` states the four marks and how to lower them.
- [ ] A test covers a rise and a fall for one mark.
