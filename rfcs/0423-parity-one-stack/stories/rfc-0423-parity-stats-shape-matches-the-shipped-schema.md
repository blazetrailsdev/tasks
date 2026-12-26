---
title: "RFC 0423's parity-stats.v1.json example matches the shipped schema"
status: in-progress
updated: 2026-12-26
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11901
claim: "2026-12-26T19:58:33Z"
assignee: "dead-port-gate-skips-class-methods-and-public-functions"
blocked-by: null
closed-reason: null
---

## Context

trails#11883 shipped `parity-stats.v1.json`. RFC 0423's README, § "What `parity-stats.v1.json` holds", still shows a different file:

- Its example keys the gates `api:compare` and `api:calls:args:naming`. The shipped file keys them `parity:api`, `parity:api:privates`, `parity:api:calls`, `parity:api:calls:args`, `parity:test` and, in `coverage.gates`, optionally `parity:api:pins:ledger`. The older spellings are rejected by the `legacy` gate anywhere in trails.
- Its example has `"enrollment": "callArgsNaming"`. The shipped `enrollment` is one of `compareApi`, `compareTests` or `sources`, and there is no separate args-naming gate.
- Its example gives a gate's `packages` entry only `matched` and `total`. The shipped API gates also carry `percent`, `misplaced` and `missing`, and the two call gates hold one `total` rather than a `packages` map.

The authority is `packages/parity/lib/parity-stats.v1.schema.json` in trails (`definitions` and `properties.coverage.properties.gates`, a closed list), written by `packages/parity/lib/parity-stats.ts`.

This matters because `stats-sync-reads-parity-stats-artifact` (trailmap) is `ready` and takes the file's shape from that README section, while also requiring that a file not matching the v1 shape is a sync error. A reader built from the README would reject every real file.

The change is to the tasks repo only: correct the prose, not the artifact.

## Acceptance criteria

- [ ] The JSON example in RFC 0423's README, § "What `parity-stats.v1.json` holds", validates against `packages/parity/lib/parity-stats.v1.schema.json` once its elided `…` values are filled in, and the section names that schema as the authority.
- [ ] The Context of `stats-sync-reads-parity-stats-artifact` names the schema file as the shape to read, not only the README section.
- [ ] No trails code, schema or artifact changes.
