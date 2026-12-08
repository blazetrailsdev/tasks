---
title: "per-package-parity-config"
status: in-progress
updated: 2026-12-08
rfc: "0277-enrollment-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11248
claim: "2026-12-08T01:12:40Z"
assignee: "per-package-parity-config"
blocked-by: null
closed-reason: null
---

## Context

The root `parity.config.ts` lists every parity unit in one `packages` array (~80 rows), and per-gate opt-in `enrollment` lists (`protocolDefinition`, `protocolCall`, `rubyCompatCalls`, `namingShape`, `callArgsNaming`). Seven more modules under `packages/parity/lib` and `packages/parity/eslint` keep their own hard-coded package lists, and `packages/parity/lib/unported-files/index.ts` imports each package's `parity/unported-files.ts` by hand.

The operator ruled (2026-12-07) that each npm package owns a `packages/<pkg>/parity.config.ts` holding all of its parity config, and that gates are on by default with per-package exemptions instead of opt-in lists:

- one file per npm package, listing every unit it holds (actionpack: actiondispatch, actioncontroller, abstractcontroller, actionpackversion; html-sanitizer: rails-html-sanitizer, loofah, crass; …);
- it carries the unit entries, gate exemptions, package-scoped conventions (scoped skip groups, Ruby-file overrides, renames, arity overrides), the mark/baseline references, the vendored source and the unported-files list;
- a package that would newly fail a default-on gate gets an exemption, converged under this RFC.

## Acceptance criteria

Phase 1 (this story):

- a package config is a plain default export `satisfies PackageParityConfig` (no define function; operator, 2026-12-07), validated when a loader collects `packages/*/parity.config.ts`; the root config's `packages` comes from them. A prettier override keeps the files free of `prettier-ignore`.
- `findParityConfig` walks past a package config to the root one.
- every unit row moves out of the root config into its package's file, with its unported-files entries inline (the `parity/unported-files.ts` modules are deleted); `unported-files/index.ts` aggregates from the package configs.

Follow-ups (file as separate stories when phase 1 lands): enrollment lists become per-package `exempt` entries; the hard-coded lists in `packages/parity` read the config; package-scoped conventions move; mark references and `sources` move.
