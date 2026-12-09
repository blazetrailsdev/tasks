---
title: "A gem's main file loads its railtie when Trails is defined (rack-attack, jbuilder, geared-pagination)"
status: draft
updated: 2026-12-08
rfc: "0142-trailties-surfaced-deviations"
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
closed-reason: null
---

## Context

Three gems load their railtie or engine from their main file, guarded on Rails being defined:

- `vendor/rack-attack/v6.8.0/lib/rack/attack.rb:15` — `require 'rack/attack/railtie' if defined?(::Rails)`
- `vendor/jbuilder/v2.14.1/lib/jbuilder.rb:370` — `require 'jbuilder/railtie' if defined?(Rails)`
- `vendor/geared_pagination/v1.2.0/lib/geared_pagination.rb:15` — `require 'geared_pagination/engine' if defined?(Rails)`

So in a Rails app, `Bundler.require` loading the gem registers the railtie, and rack-attack's `rack-attack.middleware` initializer (`vendor/rack-attack/v6.8.0/lib/rack/attack/railtie.rb:12-14`) puts `Rack::Attack` in the middleware stack with no app code.

In trails none of the three ports makes that require. `packages/rack-attack/lib/index.ts`, `packages/jbuilder/lib/jbuilder.ts` and `packages/geared-pagination/lib/geared-pagination.ts` never import `attack/trailtie.ts`, `railtie.ts` or `engine.ts`; each is reachable only as a package subpath, and `Bundler.require` (`packages/ruby-compat/lib/bundler.ts:39-81`) imports only the package's `.` entry. An app that lists `@blazetrails/rack-attack` in `dependencies` therefore gets no middleware until it imports `@blazetrails/rack-attack/attack/trailtie` itself (`packages/rack-attack/test/acceptance/trails-middleware-spec.test.ts` does so).

The railtie cannot be a static import of the main file: `@blazetrails/trailties` is an optional peer of rack-attack, as `rails/railtie` is behind `rescue LoadError; return` (`railtie.rb:3-7`). A top-level `await import()` in the main file is barred from a package's root import graph (`scripts/test-deps/yaml-optional-dependency.test.ts`). The settled shape for an optional load is an awaited step at boot (root CLAUDE.md § "An adapter file is loaded by an awaited step"), e.g. a `loadPath` entry the gem seats and the boot path awaits once `TopLevel.Trails` is seated.

## Acceptance criteria

- A booted trails app with `@blazetrails/rack-attack` in `dependencies` has `Rack::Attack` in `app.middleware` with no import of the trailtie subpath in app code; the same holds for jbuilder's railtie and geared-pagination's engine initializers.
- With `TopLevel.Trails` unseated (the package used outside an app, trailties not installed), importing each package's root loads no trailtie and raises nothing.
- No top-level `await` is added to any package's root import graph.
- The awaited step finishes before `Application.register` runs `before_configuration` (`packages/trailties/lib/application.ts:133`). The `dotenv-gem-port` RFC's `dotenv-load-entry-and-bundler-require-boot` depends on this story: dotenv's railtie registers a `before_configuration` hook, so loading it later than `register` is too late for it.
- `packages/rack-attack/test/acceptance/trails-middleware-spec.test.ts` drops its explicit `../../lib/attack/trailtie.js` import and still passes.
