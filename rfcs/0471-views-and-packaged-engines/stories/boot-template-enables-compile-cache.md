---
title: "The boot template enables Node's compile cache where Rails requires bootsnap"
status: in-progress
updated: 2026-12-28
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11999
claim: "2026-12-28T22:26:26Z"
assignee: "boot-template-enables-compile-cache"
blocked-by: null
closed-reason: null
---

## Context

Rails' generated `config/boot.rb` ends with `require "bootsnap/setup"` where
`depend_on_bootsnap?` holds
(`vendor/rails/v8.1.4.1/railties/lib/rails/generators/rails/app/templates/config/boot.rb.tt:4-6`,
`vendor/rails/v8.1.4.1/railties/lib/rails/generators/app_base.rb:683`), so a second boot
reads compiled code from `tmp/cache`.

trails ports the predicate (`packages/trailties/lib/generators/app-base.ts:862`,
`dependOnBootsnap`) but nothing calls it, and
`packages/trailties/lib/generators/trails/app/templates/config/boot.ts.tt` has no such line.
Node's own counterpart is its module compile cache (`NODE_COMPILE_CACHE`, or
`enableCompileCache` in `node:module`).

Measured on `examples/chat` (2026-12-23, Node 26.13.0): with a warm compile cache
`bin/trails db:seed` went from 14.0 s to 12.8 s in one pair of runs, 0.9 s of it boot. The box
was busy and a third run was slower than both, so repeat the measurement.

The generated file is app code, so the package rule against `node:*` imports has to be read
against it first. `examples/chat` has no `config/boot.ts`, and the vendored Campfire v1.5.13
does not use bootsnap.

## Acceptance criteria

- [ ] A generated app's `config/boot.ts` enables the compile cache under `tmp/cache` where
      `dependOnBootsnap` holds, and omits it under `--skip-bootsnap`
- [ ] The cache is on before the framework's modules load
- [ ] The PR body gives boot times with a cold and a warm cache from interleaved runs
