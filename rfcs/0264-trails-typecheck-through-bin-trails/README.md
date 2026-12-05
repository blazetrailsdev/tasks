---
rfc: "0264-trails-typecheck-through-bin-trails"
title: "Type checking through bin/trails, over a core, a models package and a views package"
status: closed
created: 2026-11-30
updated: 2026-12-05
owner: "@deanmarano"
packages:
  - activerecord-cli
  - trails-tsc
  - trailties
  - browser-runtime
  - website
  - "actionpack"
  - "tsc-core"
clusters:
  - boundary
  - one-cli
  - editor
  - follow-ups
  - "openapi"
priority: 3
---

# RFC 0264 — Type checking through bin/trails, over a core, a models package and a views package

## Summary

A trails app type-checks through two bins in two packages: `trails-tsc` (AR
model virtualization, shipped by `@blazetrails/activerecord-cli`) and
`trails-tsc-views` (TSE views, shipped by `@blazetrails/trails-tsc`). This RFC
makes `bin/trails` the only command a trails app user runs: `trails build`
(views once, autoload manifests, model-aware type check), `trails build
--watch` and `trails openapi`. trails-tsc becomes a library behind it. Three
packages remain: a new `@blazetrails/tsc-core`, the models package
(activerecord-cli) and the views package (trails-tsc). Models never depend on
views, so standalone ActiveRecord holds by construction. Audit:
`trails-tsc-merge-20261201T010246Z` (trailmap), verified on trails main
`9ca5e480cc`.

## Motivation

**Standalone ActiveRecord is broken today.** It is an operator requirement
that a project installing only activerecord and activerecord-cli gets model
type checking without actionpack, actionview, tse-compiler or zeitwerk. But
`packages/activerecord-cli/package.json` lists `@blazetrails/trails-tsc` as a
regular dependency. That package depends on zeitwerk, rack, tse-compiler,
ts-json-schema-generator and typescript-5, and has non-optional peers
actionpack and actionview. The install closure is 33 workspace packages
instead of 17, and it pulls in vite, vitest and playwright. At run time,
`tsc-wrapper/cli.ts:31` statically imports the trails-tsc barrel, which
costs about 1.0 s of import time before anything is checked.

**Views are built twice.** A generated app's `prepare` runs
`trails-tsc-views build`. Its `build` runs `trails-tsc`, which builds the
views again when the tsconfig names the ts-plugin (`cli.ts`
`buildConfiguredViews`). Measured on `examples/electron-writebook` (68 views,
26 models):

| step                                           | wall   | peak RSS |
| ---------------------------------------------- | ------ | -------- |
| `trails-tsc-views build` (TS 5.9)              | 27.3 s | 1.76 GB  |
| `trails-tsc` (views again, then the TS7 check) | 36 s   | 1.81 GB  |
| TS7 check alone                                | 8 s    | 0.34 GB  |

So prepare plus build takes about 63 s, where one pass would take about 36 s.
`trails build` (trailties `commands/build.ts`) is a third views entry point.

**The editor does not see model types.** `lsp-plugin.ts` dispatches only on
`.tse` files (RFC 0035 `lsp-plugin-ar-dispatch`, still draft).

**The naming is inverted.** This RFC makes it moot for users, since they run
only `bin/trails`. The bin named `trails-tsc` ships from the package
that is not named trails-tsc.

**The TS 5/7 split leaks into public types.** `TrailsSolutionBuilder`,
`PluginFactory` and `TrailsBuildOptions` expose `ts.ExitStatus`,
`ts.Program` and `ts.Diagnostic` from 5.9. activerecord-cli converts them
back with `fromTs5Diagnostic` and a copied `ExitStatus` enum.

## Related RFCs

- **0003 `activerecord-cli`**: set the intended edge `activerecord-cli →
trails-tsc`, with trails-tsc kept generic (README lines 67-69). This RFC
  drops that edge: activerecord-cli depends only on the neutral core. RFC
  0003's README gets a "superseded in part" note in this PR, so the two
  plans do not contradict each other.
- **0035 `tsserver-editor-plugin`** (draft): `lsp-plugin-ar-dispatch` is
  absorbed by `composed-ts-plugin-models-and-views` and closed against it.
- **0100 `package-size-and-publish-shape`**: `tsc-core` is a new publish
  unit. Like activerecord-cli and trails-tsc, it stays outside the
  `@blazetrails/trails` meta-package (`app-generator-depends-on-trails-meta-package`).
- **0125 `typescript-7-ground-floor`**: `port-trails-tsc-to-ts7-api` (blocked:
  TS7 has no solution builder and no LS plugin hosting) retargets from
  trails-tsc to tsc-core once `extract-tsc-core-package` lands. This RFC does
  not unblock it.
- **0261 `typed-json-openapi`**: owns the OpenAPI generator. This RFC only
  changes which program it type-checks against and how it is invoked.

## Design

### Packages and dependency graph

- `@blazetrails/tsc-core` (new) holds `plugin.ts` (`TscPlugin`, `LineDelta`,
  `VirtualizeOutput`), `remap.ts`, `host.ts`, `program.ts` and `build.ts`.
  Its only dependency is typescript-5. Its exported types are
  compiler-neutral, with no `ts.*` in any signature.
- `@blazetrails/activerecord-cli` (models) depends on activerecord, tsc-core
  and typescript (7). It has **no** dependency on trails-tsc: trails-tsc is an
  optional peer and is reached only by dynamic `import()`.
- `@blazetrails/trails-tsc` (views) depends on tsc-core, tse-compiler,
  zeitwerk and the rest. Its peers are actionpack and actionview. It may
  depend on activerecord-cli as an optional peer.

The boundary is enforced three ways:

1. The package.json edge (an optional peer only).
2. An ESLint `no-restricted-imports` rule on `packages/activerecord-cli/lib/**`
   that forbids static imports of `@blazetrails/trails-tsc*`, actionview,
   actionpack, zeitwerk and tse-compiler.
3. A CI smoke test that packs activerecord and activerecord-cli, installs
   them into an empty directory, and runs `trails-tsc --schema`.

### CLI

**Users run `bin/trails` and nothing else.** trailties already owns
`trails build` (`trailties/lib/commands/build.ts`, which today only calls
`buildAutoload({ views: true })`). It becomes the one types step:

- `trails build`: build the views once, write the autoload manifests, then
  run the model-aware TS7 check. All three steps run in one process, through
  library calls.
- `trails build --no-check`: skip the type check, for a fast deploy build.
  The check runs by default.
- `trails build --watch`: the views watcher plus a re-check on change. It
  replaces the `views:` Procfile line.
- `trails openapi [--check] [--client]`: RFC 0261's generator.
  `trails build --openapi` runs it last.

trailties is the one package allowed to depend on both sides. It already
depends on trails-tsc, and gains activerecord-cli as a dependency. It calls a
programmatic `typecheck()` that activerecord-cli exports from `./tsc`, so it
never shells out to a bin. Every `trails` command is `@noRailsEquivalent`,
as `build` already is.

The remaining bins are not user surface:

- `trails-tsc` (activerecord-cli) stays, models only, for a **standalone
  ActiveRecord** project, which has no `bin/trails`. It gains no views
  subcommands and does not build views.
- `trails-tsc-views` stays as an internal bin for the framework packages'
  `build:templates` scripts. No generated file, README or guide names it.

### Editor plugin

`@blazetrails/trails-tsc/ts-plugin` keeps its name and composes
`@blazetrails/activerecord-cli/ts-plugin` when that package is installed. The
models half runs the walker on TS5 through shims (the playground's approach
since trails#10952) or on the parsed-`extends` registry.

### Generated app

- `package.json.tt`: `build: "trails build && cp -R bin dist/"`; `prepare`
  is removed.
- `Procfile.dev.tt`: `views:` becomes `types: bin/trails build --watch`.
- `README.md.tt`: the deploy note names `bin/trails build`.
- `test/global-setup.ts.tt`: keeps its `buildViews` library import. It is
  test code, not something a user runs.
- `tsconfig.json.tt` is unchanged; the editor plugin is configuration, not a
  command.

### OpenAPI

`trails-tsc openapi` (`packages/trails-tsc/lib/plugins/openapi.ts`, RFC 0261
`typed-json-openapi`) stays in the views package. It imports actionpack's
`RoutesInspector`, boots `config/application.ts` and needs
`ts-json-schema-generator` and rack, so it can never be a models-side
dependency.

It builds its own plain TS 5.9 program from the tsconfig
(`openapi.ts:625`, and again at `:539` for schema generation), with no AR
virtualization. An app can therefore run three type passes over the same
controllers and models:

| pass               | compiler | models virtualized |
| ------------------ | -------- | ------------------ |
| views build        | TS 5.9   | no                 |
| `openapi`          | TS 5.9   | no                 |
| `trails-tsc` check | TS 7     | yes                |

tsc-core gains one "virtualized program" step that the views build and
openapi share, applying the AR `TscPlugin` only when activerecord-cli is
installed. `bin/trails openapi` is the user command.

## Non-goals

- **One compiler API.** The 5.9/7 split stays internal (operator ruling).
  This RFC only keeps it out of exported types. RFC 0125 owns the port.
- **A `trails-tsc` / `ar` typecheck subcommand tree.** Standalone AR keeps
  the existing models-only `trails-tsc` bin as it is.
- **Unifying `-b` onto TS7.** `trails-tsc -b` still checks on 5.9; that is
  documented in `--help`.
- **Bundle-size work.** browser-runtime and the playground touch only the
  `plugins/tse` and `type-virtualization` leaves. Those leaves stay leaves.

## Alternatives considered

- **(a) One package, one bin.** Rejected. The views dependencies would live
  in the same publish unit as models, so standalone AR would hold only by
  discipline (optional peers plus dynamic imports everywhere).
- **(c) One CLI over the current packages.** This fixes the user-facing step
  but keeps activerecord-cli depending on trails-tsc, so constraint 1 stays
  broken.
- **One `trails-tsc` CLI with `build` / `dev` subcommands** (this RFC's
  first draft). Rejected by the operator: users should only run `bin/trails`.
- **(d) Status quo plus cleanup.** This leaves two bins, the duplicate views
  pass and the inverted naming.

## Rollout

1. Boundary: `activerecord-cli-drops-trails-tsc-runtime-dep`,
   `standalone-ar-install-smoke-ci`, `extract-tsc-core-package`.
2. bin/trails: `trails-build-typechecks-and-builds-views-once`,
   `generated-app-single-types-step`, `examples-and-docs-use-bin-trails`.
3. Editor: `composed-ts-plugin-models-and-views`.
4. Follow-ups: `trails-tsc-exports-plugins-tse-subpath`,
   `trails-openapi-command`,
   `views-build-binds-against-virtualized-models`,
   `twitter-clone-views-build-pathname-error`.

## Verification

Total estimate: 11 stories, about 2,130 LOC.

- The standalone smoke job is green, and installing activerecord-cli resolves
  0 of actionpack, actionview, zeitwerk and tse-compiler.
- electron-writebook's full types step takes ≤ 40 s, down from about 63 s,
  with `buildViews` invoked exactly once.
- The declare-free fixture in `views-build-binds-against-virtualized-models`
  produces OpenAPI components and view ivar types that carry schema columns.
- `grep -rn "trails-tsc" packages/trailties/lib/generators/trails/app/templates examples/*/package.json examples/*/Procfile*`
  finds only the tsconfig `ts-plugin` entry and dependency names. No script
  or Procfile line runs a trails-tsc bin.

## Open questions

- Should `trails-tsc -b` keep checking on TS 5.9 after this RFC, or route
  each project through the TS7 path? This is out of scope here, but it
  affects what `--help` promises.
- Should tsc-core be its own published package, or a non-published internal
  workspace package that is bundled into both? This RFC assumes published.

## Changelog

- 2026-11-30: initial RFC (from audit `trails-tsc-merge-20261201T010246Z`)
- 2026-11-30: added OpenAPI design and `trails-openapi-command`
- 2026-11-30: added Related RFCs; marked RFC 0003's dependency edge superseded
- 2026-11-30: operator direction: users run only `bin/trails`. The CLI moves
  from `trails-tsc build` / `dev` to `trails build [--watch]` and
  `trails openapi`, and the RFC slug is renamed to
  `trails-typecheck-through-bin-trails`.
- 2026-11-30: operator decision: `trails build` type-checks by default, and
  `--no-check` skips the check.
