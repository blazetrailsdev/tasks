---
title: "Move the parse-only parity tools off TypeScript 5.9.3"
status: in-progress
updated: 2026-12-30
rfc: "0125-typescript-7-ground-floor"
cluster: build-infra
packages: ["parity", "scripts"]
deps: []
deps-rfc: []
est-loc: 600
priority: null
pr: trails#12085
claim: "2026-12-30T19:43:14Z"
assignee: "port-parity-checker-programs-to-ts7-api"
blocked-by: null
closed-reason: null
---

## Context

RFC 0125 kept the parity tooling and `scripts/` on the `typescript-5` alias because TypeScript 7 could not parse a file from text. TypeScript 7.1 can: `API.createSourceFile(fileName, text)` in `typescript/sync` returns a lease whose `sourceFile` is the AST, with no project (run on 7.1.2, 2026-12-30).

32 files under `packages/parity/lib`, `packages/app-parity/lib` and `scripts` import `typescript-5` and create no program or type checker. Nodes of the two versions do not mix, so a file can move only together with every file it exchanges nodes with. That splits the 19 files under 300 lines.

**In scope**, 12 files that exchange no nodes with a file outside this list:

- `packages/parity/lib/inert.ts`
- `packages/parity/lib/api-compare/report-duck-type-instanceof.ts`
- `scripts/guides-typecheck/readmes.ts`
- `scripts/mixin-declaration-drift.ts`
- `scripts/package-size/measure.ts`
- `scripts/package-size/side-effects.ts`
- `scripts/remove-duplicate-tests.ts`
- `scripts/ruby-compat-leaf.ts`
- `scripts/strip-asany.ts`
- `scripts/project-references.test.ts`
- `scripts/test-deps/package-exports-wildcard.test.ts`
- `scripts/test-deps/yaml-optional-dependency.test.ts`

**Not in scope**, and where they go:

- `callable-class.ts`, `guarded-assignment.ts` and `lint-detached-jsdoc-tags.ts` in `packages/parity/lib/api-compare/` exchange nodes with `extract-ts-api.ts`. They move with it, under `port-parity-checker-programs-to-ts7-api`. So do `class-paths.ts` and `constant-table.ts`, which use the first two.
- `controllers.ts`, `extract-cache.ts`, `settings.ts` and `write-floors.ts` in `packages/app-parity/lib/` share helpers that take nodes with `models.ts` and `app-compare.ts`. Those six are one follow-up story.
- The other files over 300 lines are follow-up stories too.

## Acceptance criteria

- [ ] The 12 files above import nothing from `typescript-5`.
- [ ] The output of each ported script is byte-identical before and after on `main`.
- [ ] The PR body has the median of three runs for each script, before and after. `API` starts a process (about 99ms on 7.0.2), so a short script may get slower. If one is more than 300ms slower, leave it on `typescript-5`, and record it and its number in RFC 0125 § "Re-check on TypeScript 7.1.2".
- [ ] Follow-up stories are filed for the app-parity six and for the remaining parse-only files, unless the times say it is not worth it. In that case the RFC records why.
