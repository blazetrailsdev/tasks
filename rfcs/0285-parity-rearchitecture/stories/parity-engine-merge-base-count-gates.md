---
title: "New engine: the merge-base count gates (sends, casts, import cycles, promises, lint counts)"
status: closed
updated: 2026-12-24
rfc: "0285-parity-rearchitecture"
cluster: gates
packages: [parity]
deps:
  - parity-gate-definition-and-ratchet-kinds
  - parity-equivalence-harness-diffs-old-and-new
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "The operator dropped the second parity engine on 2026-12-24 (tasks#468, RFC parity-one-stack). The gates stay where they are and are improved in place."
---

## Context

Five gates hold a count against the base tree or a mark: `send-count.ts` (merge-base at `:157`),
`cast-count.ts`, `import-cycles.ts` (with `:list` and `:tighten`), `promise-count.ts` (with `:ci` and
`:tighten`, per-package marks, a 10 GB heap) and `eslint-count.ts` (with `:ci`)
(`packages/parity/lib/commands.ts:91-96`, `:103-110`, `:113-115`, `:121`). The first three and `promises` run in Preflight
(`.github/workflows/ci.yml:514`, `:544`, `:740-759`), not in the comparison job. `promise-count` and
`eslint-count` run ESLint, which the index does not replace.

Side-by-side rule (RFC § "Side-by-side build, then cutover"): this story adds code under
`packages/parity/lib/engine/` and tests only. It does not edit an existing `parity:*` script, an
existing gate module's behaviour, a CI step command, or any printed summary line.

## Acceptance criteria

- [ ] Gates `api:sends`, `types:casts`, `import-cycles`, `promises` and `lint:counts` as `merge-base-count` or `mark` gates. Base resolution is the runner's (`main-artifact.ts` semantics: first parent under CI, `origin/main` locally).
- [ ] `api:sends`, `types:casts` and `import-cycles` read facts from the index. `promises` and `lint:counts` keep running ESLint, wrapped as a gate whose `check` consumes the ESLint result; the story states this limit rather than hiding it.
- [ ] The `:ci` variants disappear into the runner's base resolution: one gate definition answers both.
- [ ] Zero diff in `parity-next verify` for all five, full and `--changed`.
- [ ] The old modules and marks are unchanged.
