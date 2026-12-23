---
title: "Port dotenv/load and the railtie require, and prove .env loads at boot through Bundler.require"
status: in-progress
updated: 2026-12-23
rfc: "0287-dotenv-gem-port"
cluster: dotenv-trails
packages: ["dotenv", "trailties"]
deps: ["dotenv-trails-railtie"]
deps-rfc: []
est-loc: 320
priority: null
pr: trails#11744
claim: "2026-12-23T04:05:05Z"
assignee: "dotenv-load-entry-and-bundler-require-boot"
blocked-by: null
closed-reason: null
---

## Context

RFC Summary, §1 and §6. This is the story that delivers the goal: `pnpm add
@blazetrails/dotenv`, and `.env` files load at boot.

The gem's entry points:

- `vendor/dotenv/v3.2.0/lib/dotenv.rb:151` —
  `require "dotenv/rails" if defined?(Rails::Railtie)`, the last line of the
  file `Bundler.require` loads.
- `vendor/dotenv/v3.2.0/lib/dotenv/load.rb:1-3` —
  `defined?(Dotenv::Rails) ? Dotenv::Rails.load : Dotenv.load`, for
  `gem "dotenv", require: "dotenv/load"` and for scripts.
- `vendor/dotenv/v3.2.0/lib/dotenv/rails-now.rb:1-10` — requires
  `dotenv/load` and warns that `dotenv/rails-now` is deprecated.
- `vendor/dotenv/v3.2.0/lib/dotenv-rails.rb:1` — `require "dotenv"`, the
  dotenv-rails gem's whole `lib/`.

The trails boot path: a generated `config/application.ts` imports trailties,
then runs `await Bundler.require(...Trails.groups())`
(`packages/trailties/lib/generators/trails/app/templates/config/application.ts.tt:6-12`),
which imports the `.` export of each `@blazetrails/*` dependency
(`packages/ruby-compat/lib/bundler.ts:47-81`), and then the class body calls
`Trails.Application.register(this, import.meta.dirname)` (`:18-19`), which
runs `before_configuration` (`packages/trailties/lib/application.ts:133`).

trailties is a regular dependency of this package (RFC §1), so
`Rails::Railtie` is always defined where `dotenv.rb:151` asks. The guarded
`require` is therefore a static `import "./trails.js"` at the end of
`lib/dotenv.ts`: no top-level `await`
(`scripts/test-deps/yaml-optional-dependency.test.ts` forbids one in a
package's root import graph) and no boot step. This is not the shape
`gem-main-file-requires-its-railtie-when-rails-is-defined` needs for gems
that treat Rails as optional, and this story does not depend on it.

## Acceptance criteria

- [ ] `lib/dotenv.ts` ends with a static `import "./trails.js"`, in place of
      `dotenv.rb:151`. No file reachable from `lib/dotenv.ts` holds a
      top-level `await`.
- [ ] Importing the entry and `./trails.js` in either order, as entry
      modules of the built `dist/`, raises no TDZ error (`node -e` on each;
      a Vitest run does not prove this).
- [ ] `lib/load.ts` ports `load.rb`, and `import "@blazetrails/dotenv/load"`
      loads `.env` from the working directory in a plain Node script.
- [ ] `lib/trails-now.ts` ports `rails-now.rb` with its deprecation warning.
      `lib/dotenv-rails.rb` is `require "dotenv"`, which the package entry
      already is; it has no file of its own.
- [ ] A boot test builds an app the way trailties' application tests do, with
      `@blazetrails/dotenv` in its `package.json` `dependencies`, a `.env`
      holding `DOTENV_BOOT=1`, `.env.development` and `.env.test`, and no line
      of app code naming dotenv. It asserts, inside the `Application` class
      body after `register`, that `ENV["DOTENV_BOOT"]` and
      `process.env.DOTENV_BOOT` are `"1"`, that the per-environment file won
      over `.env`, and that `.env.local` was skipped under `TRAILS_ENV=test`.
- [ ] The same test shows a variable already set in the process environment is
      not overwritten, and is overwritten with `config.dotenv.overwrite = true`
      set before `load` is called again.
- [ ] A test covers dependency order. With dotenv listed first in
      `dependencies`, a later `@blazetrails/*` entry's module body does not yet
      see the values (they load at `before_configuration`), and
      `"@blazetrails/dotenv/load"` is the documented way to load earlier, as
      the gem's README says of `require: "dotenv/load"`.
- [ ] `packages/ruby-compat/lib/bundler.ts` and the generated
      `config/application.ts` are not edited.

## Definition of done

A test that calls `Dotenv.Trails.load()` itself does not close this story. The
load must happen because the package is a dependency.

## Verification

```sh
pnpm vitest run packages/dotenv/test/boot.trails.test.ts
pnpm --filter @blazetrails/dotenv... build
cd packages/dotenv/test/fixtures
node --input-type=module -e 'await import("@blazetrails/dotenv/load"); console.log(process.env.DOTENV)'
```

The last command prints `true`: `packages/dotenv/test/fixtures/.env` is the
gem's `spec/fixtures/.env`, whose one line is `DOTENV=true`. Node resolves
`@blazetrails/dotenv/load` from that directory by package self-reference,
through the `./*` export, onto the `dist/load.js` the build step wrote. Run it
with `DOTENV` unset in the shell.
