---
title: "engine-stylesheets-are-served-by-vite-trails"
status: in-progress
updated: 2026-12-31
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12105
claim: "2026-12-31T02:20:00Z"
assignee: "engine-stylesheets-are-served-by-vite-trails"
blocked-by: null
closed-reason: null
---

## Context

A `--mountable` plugin's own layout links `stylesheetLinkTag("bukkits/application")`
(`packages/trailties/lib/generators/trails/plugin/templates/app/views/layouts/%dasherized_namespaced_name%/application.html.tse.tt:10`),
and the generator writes `app/assets/stylesheets/bukkits/application.css` in the plugin. In the running dummy
application `GET /stylesheets/bukkits/application.css` answers 404.

`Assets#call` and `Assets.loadDigestedPaths` (`packages/vite-trails/lib/assets.ts`) look only in
`config.root.join("app/assets")`, the host application's directory, and `config/vite.json`'s
`additionalEntrypoints` name only the host's `app/assets`. An engine's assets are never a Vite input.

In Rails every engine declares its `app/assets/*` directories as a path
(`vendor/rails/v8.1.4.1/railties/lib/rails/engine/configuration.rb:80`), and propshaft, which is not vendored, serves
the files of every engine under their logical path.

The dummy application's own stylesheet is served since `plugin-dummy-app-serves-its-layout-stylesheet`.

## Acceptance criteria

- [ ] In a fresh `trails plugin new --mountable` plugin, the stylesheet that the engine's own layout links is served as `text/css` by the dummy application in development.
- [ ] The production build of a host application serves it too.
- [ ] `scripts/generated-app-smoke.sh` checks it in its plugin section.
