---
title: "Port dotenv/load and the railtie require, and prove .env loads at boot through Bundler.require"
status: draft
updated: 2026-12-09
rfc: "0000-dotenv-gem-port"
cluster: dotenv-trails
packages: ["dotenv", "trailties", "ruby-compat"]
deps: ["dotenv-trails-railtie", "gem-main-file-requires-its-railtie-when-rails-is-defined"]
deps-rfc: []
est-loc: 320
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC Summary, §6 and open question 2, which must be answered before this story
is claimed. This is the story that delivers the goal: `pnpm add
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
- `vendor/dotenv/v3.2.0/lib/dotenv-rails.rb:1` — `require "dotenv"`.

The trails boot path: a generated `config/application.ts` imports trailties,
then runs `await Bundler.require(...Trails.groups())`
(`packages/trailties/lib/generators/trails/app/templates/config/application.ts.tt:6-12`),
which imports the `.` export of each `@blazetrails/*` dependency
(`packages/ruby-compat/lib/bundler.ts:47-81`), and then the class body calls
`Trails.Application.register(this, import.meta.dirname)` (`:18-19`), which
runs `before_configuration` (`packages/trailties/lib/application.ts:133`).

The conditional require is not this story's to design.
`gem-main-file-requires-its-railtie-when-rails-is-defined`, in the
`trailties-surfaced-deviations` RFC, settles it for rack-attack, jbuilder and
geared-pagination: no static import of the railtie (trailties is an optional
peer), no top-level `await` anywhere in a package's root import graph
(`scripts/test-deps/yaml-optional-dependency.test.ts`), and an awaited boot
step over a `loadPath` entry the gem seats. This story applies that shape to
dotenv and depends on it. dotenv is the strictest user: its railtie must be
loaded before `register` runs, not merely before initializers do.

## Acceptance criteria

- [ ] `lib/dotenv.ts` seats its railtie's `loadPath` entry in the shape
      `gem-main-file-requires-its-railtie-when-rails-is-defined` lands, in
      place of `dotenv.rb:151`'s guarded `require`, and the entry is awaited
      before `Application.register` when `TopLevel.Trails?.Trailtie` is
      defined. No file reachable from `lib/index.ts` holds a top-level `await`
      or a static import of trailties. Importing
      `@blazetrails/dotenv` in a process that never loaded trailties does not
      load trailties, and `Dotenv.load()` works there.
- [ ] `lib/load.ts` ports `load.rb`, and `import "@blazetrails/dotenv/load"`
      loads `.env` from the working directory in a plain Node script.
- [ ] `lib/trails-now.ts` ports `rails-now.rb` with its deprecation warning.
      `lib/dotenv-rails.rb` has no port (no second package, RFC Non-goals); its
      `parity:api` row is settled without an allowlist entry for new code.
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
- [ ] A test covers dependency order: with dotenv listed first in
      `dependencies`, a later `@blazetrails/*` entry's module body does not yet
      see the values (they load at `before_configuration`), and
      `"@blazetrails/dotenv/load"` is the documented way to load earlier, as
      the gem's README says of `require: "dotenv/load"`.
- [ ] `Bundler.require` needs no change. If it does, the change is made in
      `packages/ruby-compat/lib/bundler.ts` with its MRI citation, not worked
      around in dotenv.

## Definition of done

A test that calls `Dotenv.Trails.load()` itself does not close this story. The
load must happen because the package is a dependency.

## Verification

```sh
pnpm vitest run packages/dotenv/test/boot.trails.test.ts
node -e 'await import("@blazetrails/dotenv/load"); console.log(process.env.DOTENV)'
```

The second command runs in `packages/dotenv/test/fixtures` against the built
`dist/`, and prints `true`.
