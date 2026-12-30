---
title: "Port trails-tsc to the TS 7 API (the split-env blocker)"
status: blocked
updated: 2026-12-09
rfc: "0125-typescript-7-ground-floor"
cluster: build-infra
packages: ["trails-tsc", "tsc-core"]
deps: ["recheck-ts7-api-surface"]
deps-rfc: []
est-loc: 600
priority: 6
pr: null
claim: null
assignee: null
blocked-by: "waits on recheck-ts7-api-surface. 7.1.1-rc ships API#createBuildOrchestrator (typescript/sync), unprobed: unknown whether it reads source through the API's virtual fs, which tsc-core's virtualizing build needs. LS plugin hosting is still absent; 7.1.1-rc types CompilerOptions.plugins as 'parsed only so tools can report that native TypeScript does not support them'. Checked 2026-12-09."
---

## Context

**Retargeted to `@blazetrails/tsc-core` (2026-11-30).** RFC 0264's
`extract-tsc-core-package` moved `plugin.ts`, `remap.ts`, `host.ts` and
`build.ts` into `packages/tsc-core/lib/`, the one package whose runtime
dependency is `typescript-5`; `program.ts` was deleted (it had no caller).
`build.ts`'s exported surface is now neutral (`TscDiagnostic`, a core-owned
`ExitStatus`), so the port replaces tsc-core's internals without touching
activerecord-cli. The `src/build.ts` and `src/host.ts` rows below now mean
`packages/tsc-core/lib/build.ts` and `lib/host.ts`.

**Not on the ground-floor path (2026-08-25).** `@blazetrails/trails-tsc`
publishes only the `trails-tsc-views` bin, serving the TSE views pipeline, which
is roadmap-stage (ActionView 8.2% of API surface, P3). The user-facing
`trails-tsc` typecheck bin belongs to `activerecord-cli`, not this package —
`src/cli.ts:6-10` says otherwise and is stale. So this package keeps a pinned
5.x and does **not** block declaring TypeScript 7 as trails' floor.

### The 7.1 plan still names neither gap (re-checked 2026-09-23)

Re-read the [7.1 iteration plan](https://github.com/microsoft/TypeScript/issues/63703)
(last edited 2026-09-12). Its "Language and Compiler → Stabilize API" list is
unchanged and still names exactly three: **Content Mapper API**, **Emit API**,
**Language Service API**. There is no solution-builder, `--build`, or watch API
line item, and nothing about a language-service _plugin_ protocol.

So the expected answer at `recheck-ts7-api-surface` is still "no" for
`src/build.ts`, and "no host injection / no plugin protocol" for
`src/lsp-plugin.ts` — the Language Service API being stabilized is the
server-owned client, which is the thing the table below already records as
unusable for plugin hosting.

Note the schedule also slipped: 7.1 beta is now **2026-10-06** and stable
**2026-11-24** (was 2026-09-09 / 2026-11-10). This story stays blocked behind
`recheck-ts7-api-surface` either way; the re-check simply happens ~4 weeks later
than planned. Nothing here changes the RFC's conclusion that this package keeps
a pinned 5.x and does not block the ground floor.

## Original context

This is **the** blocker described in RFC `0125-typescript-7-ground-floor`.
`trails-tsc` is the single package that forces a split TS 5.x + TS 7
environment, which is the shape the maintainer rejected on
[tasks PR #59](https://github.com/blazetrailsdev/tasks-legacy/pull/59) (2026-07-22:
_"Not interested in the split env, will wait for native APIs in v7."_).

Per-module status from the RFC's API-surface mapping (verified 2026-08-25
against `typescript@7.0.2` and `typescript@7.1.0-dev.20260825.1`):

| Module                                  | TS 5.x API used                                                                                                          | TS 7 path                                                                                                          |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `src/host.ts`                           | `CompilerHost`, `createIncrementalCompilerHost`, `createSourceFile`                                                      | reworkable onto `unstable/fs` `createVirtualFileSystem` + a `Project`                                              |
| `src/program.ts`                        | `createProgram`, `findConfigFile`, `readConfigFile`, `parseJsonConfigFileContent`, `ts.sys`                              | reworkable onto `API.updateSnapshot()` + 7.1's config methods                                                      |
| `src/build-views.ts`                    | `createProgram`, `createCompilerHost`, `getPreEmitDiagnostics`, formatting helpers                                       | reworkable                                                                                                         |
| `src/plugins/tse-diagnose.ts`           | `createProgram`, `createCompilerHost`, `createSourceFile`, `flattenDiagnosticMessageText`                                | reworkable                                                                                                         |
| **`src/build.ts`**                      | **`createSolutionBuilder`, `createSolutionBuilderHost`, `createEmitAndSemanticDiagnosticsBuilderProgram`, `ExitStatus`** | **none — no programmatic `--build` in TS 7**                                                                       |
| **`src/lsp-plugin.ts`** (`./ts-plugin`) | **`LanguageServiceHost`, `ScriptSnapshot`, decorating `LanguageService`**                                                | **none — 7.1's `LanguageService` is a 5-method server-owned client with no host injection and no plugin protocol** |

The four reworkable modules are real work but ordinary — and the virtual FS
makes them more tractable than the table suggests: `unstable/fs`'s `readFile`
hook is a direct analogue of `buildCompilerHost`'s source-text interception
(measured: opening all 18 project configs fired 16,233 `readFile` callbacks into
JS). The two bolded ones have no upstream story, and two candidate escapes were
measured and ruled out (2026-08-25):

- **Shell out to `tsc --build`.** Structurally impossible. `build.ts` is a
  _virtualizing_ build — plugins rewrite source text before the compiler sees it
  and `remapDiagnostics` maps coordinates back. The `tsc` CLI compiles what is on
  disk and exposes no filesystem hook.
- **Rebuild the solution builder on the API.** The API returns projects, not a
  build. Opening the root `tsconfig.json` yields 1 project with 0 root files;
  opening all 18 explicitly works but loses reference redirection —
  `activerecord`'s semantic check reports **712 diagnostics against
  `tsc --build`'s 2**, resolving `node_modules/@blazetrails/arel/src/*.ts`
  instead of `../arel/dist/*.d.ts`. No up-to-date checking, no ordering, no emit
  before 7.1.

## Acceptance criteria

- [ ] `packages/tsc-core` and `packages/trails-tsc` import no `typescript` 5.x API.
- [ ] `trails-tsc build` drives a project-references build with per-project
      incremental behaviour equivalent to today's solution-builder path.
- [ ] The `./ts-plugin` LSP export still decorates the editor language service
      (TSE files resolve, diagnostics remap), or the RFC's Non-goals are amended
      to drop it with a stated reason.
- [ ] `pnpm vitest run packages/trails-tsc/` passes.
- [ ] `pnpm why typescript` resolves exactly one `typescript` version repo-wide.

## Definition of done

Keeping a pinned TypeScript 5.x for this package does **not** close this story —
that is the split env, and it is the thing being rejected. If the two gaps have
not closed, `pnpm tasks block` this story with the specific missing API; do not
close it by narrowing the acceptance criteria.

## Verification

```bash
pnpm vitest run packages/trails-tsc/
pnpm why typescript          # expect exactly one 7.x, no 5.x
node -e "require('typescript/unstable/sync')"   # the API this package now uses
```

## Re-checked 2026-12-27

Against trails `dfe898c189`. Where this note and the text above disagree, this note is current.

Still waits on `recheck-ts7-api-surface`, which can start: TypeScript 7.1 is stable (`latest` is 7.1.2). The schedule notes above are history. `API#createBuildOrchestrator` exists since 7.1.1-rc, so "no programmatic `--build` in TS 7" is no longer certain.

## Re-checked 2026-12-30 on TypeScript 7.1.2

This note is current where it disagrees with the text above. The evidence is in the RFC, § "Re-check on TypeScript 7.1.2".

- **`packages/tsc-core/lib/build.ts`: blocked.** Missing API: a public `API#createBuildOrchestrator`. The method exists at runtime and builds source rewritten through `new API({ fs: { readFile } })`, but it is `@internal`, absent from the `.d.ts`, and outside the 7.x compatibility promise ([microsoft/TypeScript#64709](https://github.com/microsoft/TypeScript/issues/64709)).
- **`packages/trails-tsc/lib/lsp-plugin.ts` and `packages/activerecord-cli/lib/ts-plugin.ts`: blocked.** Missing API: a language-service extension that can rewrite `.ts` files. `CompilerOptions.plugins` is unsupported. A content mapper can serve `.tse`, but the compiler refuses to register one for `.ts` (TS18066).
- **Not blocked:** `createSourceFile` from text, `createProgram`, the type checker and the diagnostic formatters are all public. `port-openapi-plugin-to-ts7-api` takes `openapi.ts`. `build-views.ts`, `build-autoload.ts`, `build-templates.ts`, `promise-conditions.ts`, `plugins/tse.ts` and `plugins/tse-diagnose.ts` can be ported on their own too, but that does not remove the 5.x dependency while the two above remain.

When the build API goes public, check these against it: 7.1.2 ignores `dry` and `force` (a `dry` call writes files), returns no verbose status for `onStatus`, and calls `readFile` with no project, while `pluginFactory` is per config.
