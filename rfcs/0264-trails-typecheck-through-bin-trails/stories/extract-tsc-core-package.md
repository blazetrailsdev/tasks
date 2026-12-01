---
title: "Split plugin, remap, host and build out of trails-tsc into @blazetrails/tsc-core with neutral exported types"
status: in-progress
updated: 2026-12-01
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: boundary
packages: [trails-tsc, activerecord-cli]
deps: [activerecord-cli-drops-trails-tsc-runtime-dep]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#10955
claim: "2026-12-01T03:11:41Z"
assignee: "activerecord-cli-drops-trails-tsc-runtime-dep"
blocked-by: null
---

## Context

`packages/trails-tsc/lib/{plugin,remap,host,program,build}.ts` are the
generic core. Today `build.ts` exports `TrailsSolutionBuilder.build():
ts.ExitStatus`, `PluginFactory(plainProgram: ts.Program, options:
ts.CompilerOptions)` and `onDiagnostic(d: ts.Diagnostic)`, all from 5.9.
activerecord-cli undoes that with `fromTs5Diagnostic`, `fromTs5MessageChain`
and a copied `ExitStatus` enum in `tsc-wrapper/ar-program.ts`.

## Acceptance criteria

- [ ] New package `@blazetrails/tsc-core` whose only runtime dependency is
      typescript-5.
- [ ] No exported signature mentions a `typescript-5` type. Diagnostics use a
      neutral shape, and the exit status is a numeric enum owned by core.
- [ ] `fromTs5Diagnostic` lives in core, and the activerecord-cli copy is
      deleted.
- [ ] RFC 0125's `port-trails-tsc-to-ts7-api` is retargeted to tsc-core
      in a markdown edit on tasks main, landed alongside the trails PR (the
      tasks repo is trunk-only, so the edit cannot ride in the trails diff).
- [ ] trails-tsc re-exports from core for compatibility.
- [ ] Registrations are added: the root tsconfig reference, the ci.yml path
      regexes, and vitest aliases.

## Verification

- `pnpm vitest run packages/tsc-core packages/trails-tsc packages/activerecord-cli`
- `grep -rn "typescript-5" packages/tsc-core/lib/*.d.ts` after build
  returns no matches in exported signatures.

## Notes

New-package registrations are easy to miss: the root `tsconfig.json`
references, the `.github/workflows/ci.yml` path regexes (`AR_PKGS_RE`,
`TRAILTIES_PKGS_RE`, `TRAILS_TSC_PKGS_RE`), the `vitest.config.ts` aliases
and coverage includes, and `scripts/ci-suite-coverage.test.ts`.
