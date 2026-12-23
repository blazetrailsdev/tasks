---
title: "Port Dotenv::Rails (the railtie) and ReplayLogger, with the railtie's file, load, root, logger and Spring specs"
status: in-progress
updated: 2026-12-23
rfc: "0287-dotenv-gem-port"
cluster: dotenv-trails
packages: ["dotenv", "trailties"]
deps: ["dotenv-load-and-overwrite"]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11733
claim: "2026-12-23T00:41:44Z"
assignee: "dotenv-trails-railtie"
blocked-by: null
closed-reason: null
---

## Context

RFC §2 and §6. `vendor/dotenv/v3.2.0/lib/dotenv/rails.rb:1-111` and
`vendor/dotenv/v3.2.0/lib/dotenv/replay_logger.rb:1-20`.

`rails.rb`, top to bottom:

- A version gate (`:1-5`): warns and returns unless Rails is `>= 6.1`.
- `Dotenv.instrumenter = ActiveSupport::Notifications` (`:10`).
- A `"load.dotenv"` subscriber (`:13-18`) that calls
  `Spring.watch event.payload[:env].filename` when `Spring` is defined,
  responds to `watch`, and `Rails.application` is set.
- `class Rails < ::Rails::Railtie` (`:22`), with `delegate :files, :files=,
:overwrite, :overwrite=, :autorestore, :autorestore=, :logger, to:
"config.dotenv"` (`:23`).
- `initialize` (`:25-39`): `super`, then `config.dotenv =
ActiveSupport::OrderedOptions.new.update(logger: ReplayLogger.new,
overwrite: false, files: [...].compact, autorestore: env.test? &&
!defined?(ClimateControl) && !defined?(IceAge))`. The files are
  `".env.#{env}.local"`, `".env.local"` unless `env.test?`, `".env.#{env}"`,
  `".env"`.
- `load` (`:45-47`), `overload` (`:49-52`, deprecated), `root` (`:57-59`),
  `logger=` (`:62-65`), `env` (`:73-80`) with `TEST_RAKE_TASKS` (`:81`),
  `deprecator` (`:83-85`), `self.load` (`:89-91`).
- Initializers `"dotenv"` after `:initialize_logger` (`:93-97`),
  `"dotenv.deprecator"` (`:99-101`), `"dotenv.autorestore"` (`:103-105`).
- `config.before_configuration { load }` (`:107`).
- `Railtie = ActiveSupport::Deprecation::DeprecatedConstantProxy.new(...)`
  (`:110`).

`ReplayLogger < Logger` stores every `add` call and replays them into a real
logger (`replay_logger.rb:3-19`).

trails pieces this stands on: `Trailtie` and its static miss-forwarding Proxy
(`packages/trailties/lib/trailtie.ts:83`, `:135`, `:244`), the configuration's
`method_missing` for `config.dotenv` (`packages/trailties/lib/trailtie/configuration.ts:37-47`),
`beforeConfiguration` (`:77-79`), `OrderedOptions`, `EnvironmentInquirer`,
`TaggedLogging`, `Deprecation` and `DeprecatedConstantProxy`
(`packages/activesupport/lib/deprecation/proxy-wrappers.ts:133`), and
`Trails.RAILS_VERSION` (`packages/trailties/lib/trails.ts:131`).

Specs, `vendor/dotenv/v3.2.0/spec/dotenv/rails_spec.rb`, less the
`autorestore` block (`dotenv-autorestore`): setup (`:5-44`) builds an anonymous
`Rails::Application` rooted at the fixtures directory and clears the railtie's
`@instance`; `files` (`:46-75`: loads files for development environment; does
not load .env.local in test rails environment; can be modified in place);
watches other loaded files with Spring (`:77`); doesn't raise an error if
Spring.watch is not defined (`:85`); `before_configuration` (`:93-98`: "calls
`#load`"); `load` (`:100-145`: watches .env with Spring; loads .env.test before
.env; loads configured files; loads file relative to Rails.root; returns
absolute paths unchanged; with overwrite = true — overwrites .env with
.env.test; overwrites any existing ENV variables); `root` (`:147-162`: returns
Rails.root; falls back to RAILS_ROOT); `logger` (`:197-215`: replays to
Rails.logger; does not replace custom logger). 17 examples.

## Acceptance criteria

- [ ] `lib/trails.ts` exports the class as `Dotenv.Trails` and seats it on the
      `Dotenv` namespace; `lib/replay-logger.ts` ports `ReplayLogger` over
      ruby-compat's `Logger`.
- [ ] The constructor calls `super()` first and then assigns `config.dotenv`;
      `files` is computed from `this.env`, and `.env.local` is absent exactly
      when `env.isTest()`.
- [ ] `config.dotenv` is typed by declaration merging, so
      `Dotenv.Trails.files.push(".env.custom")` and
      `config.dotenv.overwrite = true` type-check in an app with no cast.
- [ ] `static load` is declared explicitly, as `rails.rb:89-91` declares it,
      and does not rely on the static Proxy.
- [ ] `env`'s rake arm reads `TopLevel.Rake?.application` behind the same
      `defined?` guard, and `TEST_RAKE_TASKS` is the Ruby pattern.
- [ ] `root` falls back to `ENV["TRAILS_ROOT"]` and then `Dir.pwd`, as a
      `Pathname`.
- [ ] `autorestore`'s default reads `TopLevel.ClimateControl` and
      `TopLevel.IceAge` as `defined?` checks.
- [ ] The Spring subscriber is ported with its three guards; the two Spring
      examples seat a stub on `TopLevel.Spring` and remove it afterwards.
- [ ] The `"dotenv"` initializer runs after `initialize_logger` and replaces a
      `ReplayLogger` with `TaggedLogging.new(Trails.logger).tagged("dotenv")`;
      a logger the app set is left alone.
- [ ] The `"dotenv.autorestore"` initializer's `require "dotenv/autorestore"`
      is an awaited `import()` inside the initializer; until
      `dotenv-autorestore` lands the arm is ported and its target is that
      story's file. No empty `autorestore.ts` is created here.
- [ ] `before_configuration` calls `load` synchronously: after
      `Trails.Application.register(App)` returns, `ENV` holds the fixture
      values. A test asserts this without awaiting anything.
- [ ] `Dotenv.Trailtie` is the deprecated-constant proxy for `Dotenv::Railtie`
      (`railtie` is `trailtie` in `docs/ruby-ts-conventions.md:183`), naming
      `Dotenv.Trails` as its replacement.
- [ ] The 17 examples are ported to `test/dotenv/trails-spec.test.ts` (per the scaffold
      story's file mapping and the `rails` → `trails` token rename), with a
      setup that builds a fresh application class per test and clears the
      railtie instance.
- [ ] Any hook trailties lacks for this (a way to drop a railtie's memoised
      instance in a test, `Trails.application = null`) is added in trailties at
      its Rails name, or filed against trailties with the Rails `file:line` if
      it does not fit.

## Definition of done

A railtie whose `load` only works once the application has finished
initializing does not close this story: the files must be loaded by the time
`register` returns.

## Verification

```sh
pnpm vitest run packages/dotenv/test/dotenv/trails-spec.test.ts
pnpm parity:changed
```
