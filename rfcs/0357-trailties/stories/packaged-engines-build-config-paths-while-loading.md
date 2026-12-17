---
title: "packaged-engines-build-config-paths-while-loading"
status: draft
updated: 2026-12-17
rfc: "0357-trailties"
cluster: null
packages: []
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

Rails builds the environments path eagerly into a plain accessor:
`paths.add "config/environments", glob: -"#{Rails.env}.rb"`
(`vendor/rails/v8.1.4.1/railties/lib/rails/engine/configuration.rb:96`) and
`attr_accessor :glob` (`vendor/rails/v8.1.4.1/railties/lib/rails/paths.rb:117`).
No Rails framework engine calls `config.paths` in its class body, so loading
`rails/all` from `config/boot` does not read `Rails.env`.

trails' packaged engines do call it while loading, because their files do not sit
where the gem layout puts them. Each read builds `Configuration#paths`, which
reads and memoizes `Trails.env` before a command applies `-e`:

- `packages/trailties/lib/engine.ts`, the `config` getter (`lib`, `lib/tasks`, `app/*`)
- `packages/activestorage/lib/engine.ts:101-111`
- `packages/actionmailbox/lib/engine.ts:47-58`
- `packages/actiontext/lib/engine.ts:55-68`
- `packages/turbo/lib/engine.ts:90-95`
- `packages/stimulus/lib/engine.ts:19`
- `packages/vite-trails/lib/engine.ts:23`
- `packages/devise/lib/trails.ts:34`

trails#11524 made `bin/trails` load `config/boot` first, as `bin/rails` does, and
14 trailties tests then ran as development. It made the glob a thunk
(`packages/trailties/lib/engine/configuration.ts`, `packages/trailties/lib/paths.ts`)
to fix them. The thunk is not a TypeScript limit; the early `config.paths()` calls
are the cause.

## Acceptance criteria

- No framework engine, nor `Engine#config`, builds `config.paths()` while its
  module loads; the packaged directories are still added before the first read.
- `Configuration#paths` interpolates `Trails.env` directly, `Path#glob` is a plain
  accessor, `PathOptions.glob` is a string, and the thunk's receipt is deleted.
- A test loads `@blazetrails/trailties/all`, then sets `TRAILS_ENV`, and sees
  `Trails.env` answer the new value. `commands/boot.test.ts`,
  `commands/credentials.test.ts`, `commands/initializers.test.ts` and
  `application/rake/dbs.test.ts` still pass.
