---
rfc: "0000-package-owned-parity-config"
title: "Package-owned parity config: one parity.config.ts per package, gates on by default"
status: draft
created: 2026-12-08
updated: 2026-12-08
owner: "@deanmarano"
packages:
  - "parity"
clusters:
  - config
  - default-on
---

<!-- Unnumbered until merge: copy this dir to `rfcs/0000-your-slug`, keep `rfc:`
     as 0000-your-slug and the H1 below number-free. `scripts/finalize-rfc.mjs`
     swaps 0000 for the assigned number at merge. Never use a `draft-` prefix —
     `draft` is a lifecycle status, not a dir prefix (see top-level README). -->

# RFC — Package-owned parity config

## Summary

Every npm package owns `packages/<pkg>/parity.config.ts`, a plain default
export `satisfies PackageParityConfig` that holds all of that package's parity
configuration. Every parity gate runs on every package by default; a package
opts out of a gate with an exemption in its own config, never by being left
off a list in `packages/parity`.

## Motivation

Before trails#11248, a package's parity configuration was spread over the
tooling package:

- the root `parity.config.ts` held an ~80-row `packages` array and five opt-in
  `enrollment` lists (`protocolDefinition`, `protocolCall`, `rubyCompatCalls`,
  `namingShape`, `callArgsNaming`);
- `packages/parity/lib` holds more hard-coded package lists, each a gate's own
  enrollment: `arm-throw-mark.ts:55` and `param-name-mark.ts:31`
  `GATED_PACKAGES`; `extra-surface-mark.ts:142-237` (`COUNTED_PACKAGES`,
  `TAGGED_ONLY_PACKAGES`, `ROWLESS_PACKAGES`, `GATED_PACKAGES`,
  `INLINED_FROM_PACKAGES`, `UNGATED_ALLOWED_PACKAGES`);
  `lint-inlined-from.ts:56` `MISSING_TAG_PACKAGES`; `class-paths.ts:59`
  `SEATED_PACKAGES`; `test-compare/compare.ts:100` `GATE_ENFORCED_PACKAGES`;
  `extra-surface.ts:2096` `OWN_MOVED_CREDIT_PACKAGES`;
- `unported-files/index.ts` hand-imported 31 per-package modules;
- package-scoped conventions (`SCOPED_SKIP_GROUPS`, `RUBY_FILE_TS_OVERRIDE_GROUPS`,
  renames, arity overrides) sit in the root `parity/conventions.ts`.

Adding a package meant editing several of these, and a forgotten list left the
package silently ungated. Opt-in enrollment inverts the burndown: a new package
starts outside every gate, and nothing records that it is.

## Design

### Package config

```ts
import type { PackageParityConfig } from "../parity/lib/config.js";

export default {
  units: [{ name: "actiondispatch", tsRoot: "packages/actionpack/lib/action-dispatch", … }],
  unportedFiles: [{ testFile: "…", reason: "…" }],
  exempt: { namingShape: "CONVERGEABLE <story-id>" },
} satisfies PackageParityConfig;
```

- One file per npm package, listing every unit it holds (actionpack: 4,
  html-sanitizer: 3).
- A plain object, no define function (operator, 2026-12-07).
  `loadPackageParityConfigs` imports each and `validatePackageParityConfig`
  rejects unknown keys and missing fields; key tables are typed by the config's
  keys, so a new field is a compile error until the validator knows it.
- `.prettierrc.json` gives these files `printWidth: 300`, so unit rows are one
  line with no `prettier-ignore`.
- The root config keeps only repo-wide settings and collects `packages` from
  the package configs.

### Gates on by default

Each gate's enrolled set is every package unit minus those whose config names
the gate under `exempt`. An exemption is a receipt (`PERMANENT` or
`CONVERGEABLE <story-id>`) and the set of exemptions is only-shrink. At the
switch, every package outside a gate today gets an exemption pointing at its
convergence story in the enrollment true-up RFC (0277); no package changes
gating state at the switch.

### Everything a package owns

The package config also carries its package-scoped conventions, the mark and
baseline files its gates read, and the vendored source it mirrors.

## Non-goals

- **Changing what any gate measures:** this RFC moves where configuration
  lives and flips the default; it does not change a gate's rules or marks.
- **Converging the exempted packages:** that work is the enrollment true-up
  RFC's (0277) stories.

## Alternatives considered

- **Keep opt-in lists, move them per package:** still lets a new package start
  ungated with nothing recording it.
- **`definePackageParityConfig` identity function:** replaced by
  `satisfies` plus load-time validation (operator, 2026-12-07).
- **Seed each gate's mark at its current count instead of exempting:** adds a
  mark file per package per gate; exemptions name the convergence story.

## Rollout

1. Phase 1 — `per-package-parity-config` (RFC 0277, trails#11248): package
   configs with units and inline `unportedFiles`; loader, validation, prettier
   override; manifest freshness keys and the Papers filter.
2. Phase 2 — `parity-gates-default-on-with-exemptions`: the five
   `enrollment` lists become per-package `exempt` entries.
3. Phase 3 — `parity-gate-package-lists-read-package-config`: the hard-coded
   lists in `packages/parity/lib` read the package configs.
4. Phase 4 — `package-scoped-parity-conventions-move`,
   `package-parity-config-owns-marks-and-source`.

## Verification

- No hard-coded package list remains in `packages/parity/lib` for gate
  enrollment (`grep` for the names in Motivation answers none).
- `enrollment` is gone from the root config.
- A new `packages/<pkg>/parity.config.ts` with only `units` is held by every
  gate.

## Open questions

1. **Exemption granularity.** Per package (npm dir) or per unit (actiondispatch
   vs actioncontroller)? Recommendation: per unit, keyed by unit name, since
   the gates enroll units today.
2. **Shared-source packages** (`activerecord-test-support`, `racc` inside
   ruby-compat): do their exemptions live in the host package's config?
   Recommendation: yes, beside their unit rows.

## Changelog

- 2026-12-08: initial RFC; phase 1 in review as trails#11248
