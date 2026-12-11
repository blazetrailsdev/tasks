---
title: "website-docs-build-doubled-after-every-package-api-reference"
status: in-progress
updated: 2026-12-11
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 0
pr: trails#11342
claim: "2026-12-11T01:21:22Z"
assignee: "website-docs-build-doubled-after-every-package-api-reference"
blocked-by: null
closed-reason: null
---

## Context

The `Website` job's `Build docs (typedoc + VitePress)` step went from a 2.6 min median to 5.7–7.2 min on main at 812106ec34 (2026-12-06, #11184, "add every published package to the API reference"). That is expected growth from documenting every package instead of a subset. This story is about getting time back without dropping any of them.

Research on run 48671672440 (job 149599317885, `docs:build` = 7.2 min):

| Phase                                                                                                    | Time    |
| -------------------------------------------------------------------------------------------------------- | ------- |
| `pnpm -w exec tsc --build tsconfig.json` (`packages/website/package.json:17`, the whole workspace, cold) | 1.9 min |
| typedoc: 81 projects converted, merged, markdown emitted; 0 errors, **5,338 warnings**                   | 2.0 min |
| `escape-typedoc` / `api-index` post-processing (2,691 files, 83 dead links repointed)                    | 5 s     |
| VitePress "building client + server bundles"                                                             | 2.3 min |
| VitePress "rendering pages"                                                                              | 0.9 min |

Every API member is its own markdown page (2,691 files), and VitePress bundles and renders each one. "The language 'tse' is not loaded, falling back to 'txt'" repeats through the build.

## Acceptance criteria

Measure each of these and keep the ones that pay off:

- **Page count.** Have typedoc-plugin-markdown emit one page per module, or per package, instead of one per member (`outputFileStrategy` / `membersWithOwnFile`), keeping anchors. The two VitePress phases scale with the page count.
- **The cold `tsc --build`.** Reuse built `dist`/`.d.ts` from the build job (artifact or cache keyed on the source hash), or run typedoc from source with `skipErrorChecking`, rather than building the whole workspace inside this step.
- **typedoc time.** Try `skipErrorChecking: true`, and check whether 81 separate programs (`entryPointStrategy: packages`) can share one program.
- **Warnings.** Bucket the 5,338 warnings by kind. Fix or silence the dominant kinds, since logging 16k lines is itself time. Register the `tse` language with Shiki.
- **When it runs.** If full docs are still over ~4 min, PRs that do not touch exported `.d.ts` surface or `packages/website/docs/**` run a fast build without the API pages, and main/schedule runs the full one.
- Every published package stays in the API reference. The step is at most ~4 min median on main, and the PR body has a per-phase before/after table.
