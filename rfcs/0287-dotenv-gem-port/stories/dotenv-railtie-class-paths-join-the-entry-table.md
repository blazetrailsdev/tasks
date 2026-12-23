---
title: "Seat Dotenv.Trails and ReplayLogger in the package entry's class-path table"
status: in-progress
updated: 2026-12-23
rfc: "0287-dotenv-gem-port"
cluster: null
packages: []
deps:
  - dotenv-load-entry-and-bundler-require-boot
deps-rfc: []
est-loc: 25
priority: null
pr: trails#11744
claim: "2026-12-23T04:46:21Z"
assignee: "dotenv-railtie-class-paths-join-the-entry-table"
blocked-by: null
closed-reason: null
---

## Context

`Dotenv::Rails` and `Dotenv::ReplayLogger`
(`vendor/dotenv/v3.2.0/lib/dotenv/rails.rb:22`, `replay_logger.rb:3`) are part of
what `require "dotenv"` loads, because `dotenv.rb:151` ends with
`require "dotenv/rails" if defined?(Rails::Railtie)`.

trails#11733 ported both before `lib/dotenv.ts` imported them, so they were
outside the package entry's graph and `pnpm parity:class-paths` seated neither:
`rbModName(Dotenv.Trails)` answered `"Trails"`. That PR registered them as lazy
files:

- `LAZY_DIRS.dotenv: ["replay-logger.ts", "trails.ts"]` in
  `packages/parity/lib/api-compare/class-paths.ts:290`
- `packages/dotenv/lib/constants.trails.generated.ts` and
  `constants.replay-logger.generated.ts`, each imported by the first line of its
  file.

`dotenv-load-entry-and-bundler-require-boot` ends `lib/dotenv.ts` with
`import "./trails.js"`. Both files are then reachable from the entry, and the
generator treats a `LAZY_DIRS` file as lazy only while it is not
(`class-paths.ts:641-643`). The row then does nothing, and the two tables and
their imports have no reason to exist.

## Acceptance criteria

- [ ] The `dotenv` row is gone from `LAZY_DIRS`.
- [ ] Both classes are seated by the package entry's table. The two per-file
      tables and the imports of them in `trails.ts` and `replay-logger.ts` are deleted.
- [ ] `rbModName(Dotenv.Trails)` is still `"Dotenv::Trails"`,
      `Dotenv.Trails.railtieName()` is `"dotenv_trails"` and
      `rbModName(ReplayLogger)` is `"Dotenv::ReplayLogger"`
      (`packages/dotenv/test/trails.trails.test.ts`, "names itself by its path").
- [ ] `pnpm parity:class-paths:check` passes.
- [ ] If `dotenv-load-entry-and-bundler-require-boot` already made this change,
      close this story with that PR's number.
