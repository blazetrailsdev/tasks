---
title: "Bundler.require requires every default dependency, with a require:false opt-out"
status: closed
updated: 2026-12-01
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "FALSIFIED: trails has no gems. Importing every package.json dependency at boot would load toolchain packages (vite, typescript); Bundler.require importing only @blazetrails/* ports is the npm shape, so there is no require: false opt-out to add. Ruled by the operator on 2026-12-01."
---

## Context

`Bundler::Runtime#require` (`vendor/ruby/v3.3.11/lib/bundler/runtime.rb:40-75`) requires every dependency in the requested groups. It honours `require: false` and `autorequire`, and falls back to the dash-to-slash namespaced file.

trails' `Bundler.require` (`packages/ruby-compat/lib/bundler.ts`, trails#10347) differs in three ways:

- It imports only the `@blazetrails/*` entries in `package.json` `dependencies`, and skips every other package.
- It has no `require: false` arm.
- Only the `:default` group requires anything.

## Converged shape

- A per-dependency opt-out takes the place of `require: false`, for example a `trails.require` map in `package.json` naming packages not to import.
- Every `:default` dependency is imported unless it is opted out.
- The namespaced-file fallback (`runtime.rb:62-70`) and `GemRequireError` wrapping (`runtime.rb:57-58`) are ported.

## Acceptance criteria

- The `@blazetrails/` prefix filter is gone.
- `bundler.trails.test.ts` covers the opt-out arm.
