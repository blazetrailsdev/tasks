---
title: "parity:changed skips chat, surfguard and platform-agent, so their gate failures only show in CI"
status: done
updated: 2026-12-14
rfc: "0380-ci-and-dev-time-round-3"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11423
claim: "2026-12-14T04:26:04Z"
assignee: "parity-changed-covers-units-outside-packages"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:changed` is the one-command local check (CLAUDE.md, "Before you open the PR", step 10), but `changedPackages` in `packages/parity/lib/changed.ts` matches only `^packages/([^/]+)/`. The comparison also covers units outside that folder: `chat`, `platform-agent` and `surfguard` (`packages/parity/lib/api-compare/config.ts:180-186`, `examples/chat/parity.config.ts`).

On trails#11410, which edited `examples/chat/app/helpers/**`, `parity:changed --full` said `OK (actioncable, geared-pagination, parity:api)`. CI's Rails API/Test Comparison then failed with five new call-argument rows, all in `chat`. `--full` did not help: it adds the unscoped compare but not the gates that read it. Nothing in the output said chat had been left out.

## Acceptance criteria

- A changed file under any enrolled unit's folder, `examples/**` included, selects that unit. The folders come from the parity config, not a second list.
- `pnpm parity:changed` on a branch that changes a call argument in `examples/chat/app/helpers` fails with the same call-args row CI reports.
- A test of `changedPackages` / `plan` covers a `chat` file and a `surfguard` file.
