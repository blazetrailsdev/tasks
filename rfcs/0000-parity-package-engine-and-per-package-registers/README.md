---
rfc: "0000-parity-package-engine-and-per-package-registers"
title: "@blazetrails/parity: engine, config and per-package registers"
status: draft
created: 2026-12-02
updated: 2026-12-02
owner: "@deanmarano"
packages:
  - "parity"
  - "scripts"
clusters:
  - registers
  - config
  - package
---

<!-- Unnumbered until merge: copy this dir to `rfcs/0000-your-slug`, keep `rfc:`
     as 0000-your-slug and the H1 below number-free. `scripts/finalize-rfc.mjs`
     swaps 0000 for the assigned number at merge. Never use a `draft-` prefix —
     `draft` is a lifecycle status, not a dir prefix (see top-level README). -->

# RFC — @blazetrails/parity: engine, config and per-package registers

## Summary

The parity tooling moved from `scripts/` into one package, `packages/parity`,
with a `parity` bin behind every root `parity:*` script. That move was
mechanical: code, registers and trails-specific tables all moved together and
none changed format. This RFC finishes the job the operator asked for on
2026-12-02: the package becomes a reusable Ruby-to-TypeScript parity engine,
trails' own facts move into a config file the engine reads, and every
register (baseline, mark, pin, ledger, receipt) moves out of the package and
next to the package it describes.

## Motivation

After the move, `packages/parity/lib` holds three different things in one
tree:

- **Engine code**: the extractors, comparers, ratchet gates and the stats
  sync.
- **trails' configuration**, written as code constants: `MANIFEST_PACKAGES`
  (`packages/parity/lib/api-compare/config.ts:209`), `PATH_SEGMENT_ALIASES`,
  `RUBY_FILE_TS_OVERRIDES`, `SKIP_GROUPS` and `SCOPED_SKIP_GROUPS`
  (`packages/parity/lib/conventions.ts:215,236,706,855`), and the enrollment
  lists (`ENROLLED_PACKAGES` in `lint-ruby-compat-calls.ts:82`, `ENROLLED` in
  `lint-naming-shape.ts:30`, `NAMING_ENROLLED_PACKAGES` in
  `lint-call-args.ts:107`, the two `PROTOCOL_*_ENROLLED_PACKAGES` sets in
  `conventions.ts:648,681`).
- **trails' debt registers**: 36 body-pin files, the `call-mismatches-exclude`
  and `call-mismatches-unreviewed` shards, ten `*-mark.json` files under
  `api-compare/`, three more at the lib root (`module-count`, `promise-count`,
  `import-cycles`), the bump ledger, `unported-files/<package>.ts` and
  `test-compare/assertion-receipts/<package>.ts`.

Two costs follow. Nobody else can use the engine, because pointing it at
another Ruby source and TS tree means editing its source. And every PR that
converges one package's deviation edits a file inside `packages/parity`, so
unrelated packages conflict there and a package's debt is not visible in the
package's own directory.

## Design

### The config file

One file at the repository root, `parity.config.ts`, default-exports
`defineParityConfig({ ... })` from `@blazetrails/parity`. The engine resolves
it by walking up from the working directory, as ESLint and Vitest resolve
theirs. It is TypeScript rather than JSON because `SKIP_GROUPS` and the
unported-files entries carry regular expressions and typed entries.

It holds, and the engine stops hard-coding:

- `sources`: where the vendored Ruby trees are and which version is active
  (today `vendor/sources.ts`).
- `packages`: the compared packages, each with its Ruby root, its TS root and
  its register directory.
- `conventions`: the path and name tables above, layered over the engine's
  language-level rules (snake_case to camelCase, `?` to `is*`), which stay in
  the engine.
- `enrollment`: one list per gate.

A second, per-package config file was considered and rejected below.

### Per-package registers

A package's registers live in `packages/<pkg>/parity/`. The directory is not
published (`files` in each `package.json` already allowlists `dist`), and a
package's `CLAUDE.md` can link to it.

| Register today (under `packages/parity/lib/`)            | Becomes                                              |
| -------------------------------------------------------- | ---------------------------------------------------- |
| `api-compare/call-mismatches-exclude/<pkg>/…`            | `packages/<pkg>/parity/call-mismatches-exclude/…`    |
| `api-compare/call-mismatches-unreviewed/<pkg>/…`         | `packages/<pkg>/parity/call-mismatches-unreviewed/…` |
| `api-compare/body-pins/<ruby-namespace>.json`            | `packages/<pkg>/parity/body-pins.json`               |
| `api-compare/*-mark.json`, `{module,promise}-count-mark` | `packages/<pkg>/parity/marks.json`, one key per gate |
| `unported-files/<pkg>.ts`                                | `packages/<pkg>/parity/unported-files.ts`            |
| `test-compare/assertion-receipts/<pkg>.ts`               | `packages/<pkg>/parity/assertion-receipts.ts`        |
| `bump-ledger/<source>.json`                              | stays keyed by source, under `vendor/<source>/`      |

Registers keyed by Ruby namespace (`actiondispatch`, `abstractcontroller`)
are re-keyed to the trails package that ports them; the config's `packages`
entries carry the namespace list. Rows that belong to no package
(`unported-files/unscoped.ts`, the `scripts` and `website` promise buckets,
`import-cycles-mark.json`) move to a root `parity/` directory beside
`parity.config.ts`.

Each gate keeps its contract (only-shrink, no reseed, `:tighten` writes down
only). Gates that compare against the merge-base read the base path through
one shared helper that also knows the pre-move path, so the PR that moves a
register is itself gated.

### The package

`@blazetrails/parity` stays tsx-run and private until the config split is
done; publishing is the last story. The ESLint rules that read parity data
already live in `packages/parity/eslint/` and are exported as a plugin once
their manifests are addressed through the config.

## Non-goals

- **Sibling comparers.** `scripts/fixtures-compare`, `scripts/schema-compare`,
  `scripts/rails-find` and the `build-rails-*-manifest` scripts stay in
  `scripts/`; the operator left them out of scope on 2026-12-02.
- **Changing any gate's verdict.** Every story here is a relocation or a
  parameterisation. A count that moves is a bug in the story.
- **The non-parity ESLint rules.** `eslint/` keeps the rules that read no
  parity data.

## Alternatives considered

- **One config file per package.** Puts a package's Ruby root beside its
  registers, but the conventions tables and enrollment lists are cross-package
  and would need a root file anyway. Two config layers for one consumer.
- **Leave registers in the tooling package.** No reader changes, but keeps
  the conflict surface and keeps trails' data inside a package meant to be
  reusable.
- **JSON config.** Cannot hold `SKIP_GROUPS`' patterns or typed entries.

## Rollout

1. Registers, one family per story, each from `main` with no shared files:
   `per-package-call-mismatch-registers`, `per-package-body-pins`,
   `per-package-mark-files`, `per-package-unported-files-and-assertion-receipts`,
   `bump-ledger-moves-beside-its-vendored-source`.
2. Config: `parity-config-file-holds-packages-and-sources`, then
   `parity-config-holds-conventions-and-enrollment`.
3. Package: `parity-tooling-is-its-own-tsconfig-project`,
   `parity-bin-dispatches-in-process`, `parity-eslint-rules-export-as-a-plugin`.

## Verification

- `git ls-files packages/parity | grep -E '(mark|baseline|pins).*\.json$'`
  prints nothing, and neither does a grep for `"activerecord"` in
  `packages/parity/lib` outside tests.
- `pnpm parity:api`, `pnpm parity:test` and every ratchet gate report the same
  numbers before and after each story.
- A fixture repository under `packages/parity/test/` with its own
  `parity.config.ts` runs `parity api` green without touching engine source.

## Open questions

1. **Marks: one `marks.json` per package, or one file per gate per package?**
   Recommendation: one file. A tighten touches one key, and a package's whole
   debt reads in one place. The cost is that two gates tightened in sibling
   PRs for the same package conflict on one file.
2. **Is `packages/<pkg>/parity/` the right directory name?** It collides with
   nothing today. `.parity/` hides it from a casual listing, which defeats the
   point.

## Changelog

- 2026-12-02: initial RFC, filed with the mechanical move.
