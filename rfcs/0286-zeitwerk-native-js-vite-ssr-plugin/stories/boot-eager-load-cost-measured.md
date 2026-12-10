---
title: "Measure what the forced boot eager load costs under vitest and in development"
status: done
updated: 2026-12-10
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: eager-load
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: null
claim: "2026-12-10T00:10:04Z"
assignee: "boot-eager-load-cost-measured"
blocked-by: null
closed-reason: null
---

## Context

`setup_main_autoloader` ends with `await autoloader.eagerLoad()` whatever
`config.eager_load` says (`packages/trailties/lib/application/finisher.ts:121`),
and `setup_once_autoloader` does the same (`application/bootstrap.ts:170`).
Rails' `setup_main_autoloader` ends at `autoloader.setup`
(`vendor/rails/v8.0.5.2/railties/lib/rails/application/finisher.rb:45`), and
its generated `test.rb` sets `config.eager_load = ENV["CI"].present?`
(`railties/lib/rails/generators/rails/app/templates/config/environments/test.rb.tt:16`)
so a single test loads only what it touches.

`packages/trailties/CLAUDE.md` § "The application loader is Zeitwerk" ratifies
the trails behaviour. RFC open question 2 asks whether to revisit it, and the
case for doing so is cost: under vitest each test file boots the application
in its own module graph. Nobody has measured it.

## Acceptance criteria

- [ ] For `examples/twitter-clone` and for trailmap, report the wall time of
      `setup_main_autoloader`'s eager load and its share of a boot: under
      plain Node, and per test file under vitest.
- [ ] Report the same with the eager load skipped
      (`config.deferBootEagerLoad`, `finisher.ts:121`), to bound what a
      non-eager boot could save.
- [ ] The numbers are written into the RFC's § "`config.eager_load`", with the
      command that produced them. Measure outside vitest's transform where
      the number is a microbenchmark.

## Definition of done

A measurement and its write-up. No behaviour changes.
