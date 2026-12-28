---
title: "Converge the last seven call-mismatch rows with the RFC 0047 seed reason"
status: ready
updated: 2026-07-27
rfc: "0332-parity"
packages: ["actionview", "trailties"]
cluster: null
deps: []
deps-rfc: []
est-loc: 120
priority: 9
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The call-mismatch baseline once held 4,871 rows with the generic "Baseline (RFC 0047)" reason, which nobody had reviewed. Seven are left (trails `dfe898c189`), all under `packages/<pkg>/parity/call-mismatches-exclude/`:

| file                                         | Ruby method   | missing call |
| -------------------------------------------- | ------------- | ------------ |
| `actionview/flows.json`                      | `set`         | `new`        |
| `actionview/helpers/text-helper.json`        | `safe_concat` | `concat`     |
| `actionview/helpers/text-helper.json`        | `truncate`    | `capture`    |
| `actionview/path-set.json`                   | `exists?`     | `any?`       |
| `trailties/application.json`                 | `config_for`  | `parse`      |
| `trailties/engine/configuration.json`        | `initialize`  | `new`        |
| `trailties/source-annotation-extractor.json` | `find_in`     | `call`       |

## Acceptance criteria

- Each body is read against its Rails method and converged, and its row is deleted by hand.
- A row that a TypeScript limit forces is replaced by a receipt at the call site.
- `git grep "Baseline (RFC 0047)" -- 'packages/*/parity/call-mismatches-exclude/**'` finds nothing (it finds seven rows today; without the `/**` it matches no file at all), the matching `call-mismatches-unreviewed` marks are lowered, and `pnpm parity:api:calls` passes.
