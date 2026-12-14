---
title: "parity-gates-default-on-with-exemptions"
status: done
updated: 2026-12-14
rfc: "0280-package-owned-parity-config"
cluster: default-on
packages:
  - "parity"
deps: ["per-package-parity-config"]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11419
claim: "2026-12-14T02:39:08Z"
assignee: "package-scoped-parity-conventions-move"
blocked-by: null
closed-reason: null
---

## Context

The root `parity.config.ts` `enrollment` block lists, per gate, the units it
holds: `protocolDefinition` and `protocolCall` (read at
`packages/parity/lib/conventions.ts:77-78`, sets at `:427`, `:438`),
`rubyCompatCalls` (`lint-ruby-compat-calls.ts:85`), `namingShape`
(`lint-naming-shape.ts:33`), `callArgsNaming` (`lint-call-args.ts:111`).
`ParityEnrollment` is in `packages/parity/lib/config.ts`.

## Acceptance criteria

- `PackageParityConfig` gains `exempt`, keyed by gate name, each value a
  receipt (`PERMANENT` or `CONVERGEABLE <story-id>`), validated like the rest
  of the config.
- Each gate's enrolled set is every unit minus the exempt ones; `enrollment`
  and `ParityEnrollment` are deleted.
- Every unit outside a list today gets an exemption naming its convergence
  story in RFC 0277 (or `PERMANENT` where ruled); no gate's enrolled set
  changes, verified by diffing the computed sets against main's lists.
