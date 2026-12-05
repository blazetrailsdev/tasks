---
title: "parity.config.ts holds the trails convention tables and gate enrollment"
status: in-progress
updated: 2026-12-05
rfc: "0272-parity-package-engine-and-per-package-registers"
cluster: config
packages: [parity]
deps: [parity-config-file-holds-packages-and-sources]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11141
claim: "2026-12-05T04:56:15Z"
assignee: "parity-api-runs-from-a-loaded-config-root"
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/conventions.ts` mixes language-level rules with trails
data: `PATH_SEGMENT_ALIASES` (`:215`), `RUBY_FILE_TS_OVERRIDES` (`:236`),
`SKIP_GROUPS` (`:706`), `SCOPED_SKIP_GROUPS` (`:855`) and the two
`PROTOCOL_*_ENROLLED_PACKAGES` sets (`:648,681`). Enrollment lists are spread
over the gates: `ENROLLED_PACKAGES` (`api-compare/lint-ruby-compat-calls.ts:82`),
`ENROLLED` (`lint-naming-shape.ts:30`), `NAMING_ENROLLED_PACKAGES`
(`lint-call-args.ts:107`). `docs/ruby-ts-conventions.md` is generated from
`conventions.ts`, and CLAUDE.md tells contributors to change rules there.

## Acceptance criteria

- [ ] The tables above are in the config under `conventions` and
      `enrollment`; the engine keeps only rules that hold for any
      Ruby-to-TS port.
- [ ] `pnpm parity:api:conventions --check` still verifies the generated
      doc, now from engine rules plus config.
- [ ] `@blazetrails/parity/conventions` keeps exporting what the ESLint rules
      and `scripts/` import, resolved through `loadParityConfig` from the
      engine's own location (the module is synchronous to those consumers, so
      it loads the config once at module evaluation). Answering a
      _different_ loaded config's conventions per call is
      `parity-conventions-engine-takes-loaded-conventions`.
- [ ] CLAUDE.md and `docs/parity-gates.md` point at the config for the
      tables that moved.
- [ ] Every gate reports the same counts.
