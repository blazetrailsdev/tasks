---
title: "Close out parity and document the packages"
status: in-progress
updated: 2026-12-27
rfc: "0432-state-machines-gem-port"
cluster: state-machines-close
packages:
  [
    "state-machines",
    "state-machines-activemodel",
    "state-machines-activerecord",
    "state-machines-audit-trail",
    "state-machines-diagram",
    "state-machines-graphviz",
    "vitest-matchers",
  ]
deps:
  [
    "state-machines-overlapping-events",
    "state-machines-branch-specs",
    "state-machines-node-collection-specs",
    "state-machines-functional-specs-refusals",
    "state-machines-functional-specs-models",
    "state-machines-event-specs-1",
    "state-machines-event-specs-2",
    "state-machines-event-collection-and-path-specs",
    "state-machines-machine-specs-1",
    "state-machines-machine-specs-2",
    "state-machines-machine-specs-3",
    "state-machines-machine-specs-4",
    "state-machines-machine-collection-and-integration-specs",
    "state-machines-state-specs-1",
    "state-machines-state-specs-2",
    "state-machines-transition-specs-1",
    "state-machines-transition-specs-2",
    "state-machines-transition-specs-3",
    "state-machines-transition-collection-specs-1",
    "state-machines-transition-collection-specs-2",
    "state-machines-transition-collection-specs-3",
    "state-machines-activemodel-specs",
    "state-machines-activerecord-state-column-specs",
    "state-machines-activerecord-enums",
    "state-machines-activerecord-event-attribute-specs",
    "state-machines-activerecord-callback-and-validation-specs",
    "state-machines-activerecord-scope-and-i18n-specs",
    "state-machines-activerecord-after-commit",
    "state-machines-activerecord-direct-assignment-specs",
    "state-machines-model-type-generator",
    "state-machines-audit-trail-specs",
    "state-machines-audit-trail-generator",
    "state-machines-vitest-matchers-specs",
    "state-machines-diagram-builder-specs",
    "state-machines-graphviz",
    "state-machines-ruby-written-fixture",
  ]
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11941
claim: "2026-12-27T15:28:58Z"
assignee: "state-machines-class-method-type-generator"
blocked-by: null
closed-reason: null
---

## Context

Runs once everything else has landed.

## Acceptance criteria

- [ ] `pnpm parity:api` and `pnpm parity:test` are at 100% for every new package, less the permanent rows in RFC § Non-goals. No baseline rows.
- [ ] Each README covers installation, the DSL differences from Ruby (RFC § 2), and which methods are async. The core one opens with awaiting `canIgnite()`.
- [ ] The matrix in `docs/method-missing-definers.md` and the package list in the root README include the new packages.
