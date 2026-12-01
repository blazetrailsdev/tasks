---
title: "Split plugin, remap, host and build out of trails-tsc into @blazetrails/tsc-core with neutral exported types"
status: draft
updated: 2026-11-30
rfc: "0000-trails-tsc-one-cli"
cluster: boundary
packages: [trails-tsc, activerecord-cli]
deps: [activerecord-cli-drops-trails-tsc-runtime-dep]
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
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
- [ ] trails-tsc re-exports from core for compatibility.
- [ ] Registrations are added: the root tsconfig reference, the ci.yml path
      regexes, and vitest aliases.
