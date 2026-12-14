---
title: "ruby-compat-file-umask"
status: draft
updated: 2026-12-07
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/rails/v8.0.2/railties/lib/rails/generators/rails/plugin/plugin_generator.rb:186` reads `File.umask`
for `bin`'s mode. ruby-compat's `File` has no `umask`, so `PluginBuilder#bin` in
`packages/trailties/src/generators/rails/plugin/plugin-generator.ts` passes `0o755` unmasked.

## Converged so far

Checked against trails `b93373ccb0` on 2026-12-01.

- `File.umask` is ported, reading only (`packages/ruby-compat/lib/file.ts:832`), and `packages/trailties/lib/generators/trails/app/app-generator.ts:239,286` call `0o755 & ~File.umask()`.

## Acceptance criteria

- `PluginBuilder#bin` calls `0o755 & ~File.umask()` (`plugin_generator.rb:186`) and its `@missingRailsCall umask` receipt is removed.
