---
title: "The local parity check runs the count gates and pinned lists CI fails on"
status: in-progress
updated: 2026-12-26
rfc: "0403-agent-dev-loop-round-2"
cluster: gate-feedback
packages: ["parity", "scripts"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11883
claim: "2026-12-26T11:44:33Z"
assignee: "local-parity-check-runs-the-preflight-count-gates"
blocked-by: null
closed-reason: null
---

## Context

trails#11860 added a package. `pnpm parity:changed --full` and `pnpm guards` both passed, and CI then failed twice on checks that neither one runs:

- **Preflight, "Literal-name send count"** (`.github/workflows/ci.yml:586`, `pnpm parity:api:sends`): `state-machines/lib/machine/utilities.ts: 0 → 1`. Preflight also runs `parity:types:casts`, `parity:marks` and `parity:import-cycles`. `packages/parity/lib/changed.ts` names none of the four, though each compares with the merge base and takes seconds. A red Preflight also cancels the rest of the run.
- **Repo Checks**, on lists that a new package must join:
  - `packages/parity/test/config.test.ts`: "%s holds exactly these units: the set only grows" (six of the `HELD` lists).
  - `packages/parity/test/api-compare/scope.test.ts`: "judge populations every scoped package is outside of" (`COMPARISON_FULL_PKGS` in `scripts/ci/pr-scope.sh`).
  - `packages/parity/eslint/no-bare-ruby-compat-import.test.mjs`: "holds the eight packages already at zero, sorted".

`packages/parity/lib/guards.json` is the list of tests that hold a hand-kept list to the tree. It names three titles of `config.test.ts`, but none of the tests above. CLAUDE.md tells an author to run `pnpm guards` after adding a package, so that run should have caught all three.

The bundled runner of RFC 0423 may take over the count gates later. This story is the small fix until then.

## Acceptance criteria

- [ ] `pnpm parity:changed` runs `parity:api:sends`, `parity:types:casts`, `parity:marks` and `parity:import-cycles`, and names the one that fails, as it does for its other gates.
- [ ] `guards.json` names the three tests above, so `pnpm guards` fails when a new package is missing from one of those lists.
- [ ] A literal-name `rbFSend` added to a package file fails `pnpm parity:changed` locally. Removing a package from one `HELD` list fails `pnpm guards`.
- [ ] `docs/parity-gates.md` says which count gates the local check covers.
