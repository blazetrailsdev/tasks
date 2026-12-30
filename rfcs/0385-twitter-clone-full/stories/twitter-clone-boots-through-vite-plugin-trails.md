---
title: "twitter-clone-boots-through-vite-plugin-trails"
status: closed
updated: 2026-12-30
rfc: "0385-twitter-clone-full"
cluster: null
packages:
  - "vite-plugin-trails"
  - "vite-trails"
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "RFC 0385 superseded by 0424-devise-gallery-example"
---

## Context

After trails#11502, `examples/twitter-clone` boots with `bin/trails server`
through rackup's Node handler and serves no client assets. Its
`vite.config.ts` calls `trailsPlugin()` with no options, which only supplies
the autoload import graph for vitest.

`@blazetrails/vite-plugin-trails` has a server mode: `trailsPlugin({ server:
true })` makes `trails server` load the application through Vite's module
runner and serve it, its client assets and HMR from one origin, rebuilding a
changed view (`packages/vite-plugin-trails/README.md`). `trails new
--dev-server=in-process` generates that config
(`packages/trailties/lib/generators/trails/app/app-generator.ts:204`, `:295`),
and `scripts/generated-app-smoke.sh:98-106` checks a generated app boots that
way ("Booting DevServer"). No example app uses it yet.

The client side is `vite_ruby`'s: `bin/trails vite:install`
(`packages/vite-trails/lib/tasks/vite.rake.ts`) writes `config/vite.json`, the
`bin/vite` binstub and `app/javascript/entrypoints/application.js`, and the
layout renders `viteClientTag` / `viteJavascriptTag`
(`packages/vite-trails/lib/tag-helpers.ts`).

`vite:install` and the `css:install:*` tasks come from
`@blazetrails/vite-trails`' engine, which adds its `lib/tasks` to an app's
rake paths (`packages/vite-trails/lib/engine.ts:23-24`). twitter-clone depends
on neither `@blazetrails/vite-trails` nor `@blazetrails/vite-assets`, so
`bin/trails -T` lists no `vite:` or `css:` task there today (`examples/chat`,
which depends on both, lists them).

## Acceptance criteria

- `examples/twitter-clone/package.json` depends on `@blazetrails/vite-trails`
  and `@blazetrails/vite-assets`, and `bin/trails -T` lists `vite:install` and
  `css:install:tailwind`.
- `examples/twitter-clone/vite.config.ts` is what `trails new
--dev-server=in-process` generates, keeping the example's `test` block, and
  `bin/trails vite:install` has been run in the example (its output
  committed, as an app would).
- `bin/trails server` boots through `DevServer` and serves the app, `/@vite/client`
  and the application entrypoint from one origin; the layout renders the Vite
  tags.
- An example test or a CI step (as `generated-app-smoke.sh` does) boots the
  server and checks one page carries the Vite client tag and the entrypoint
  answers.
- The README's "Run it" says how the app boots, and `pnpm dev` still starts it.
