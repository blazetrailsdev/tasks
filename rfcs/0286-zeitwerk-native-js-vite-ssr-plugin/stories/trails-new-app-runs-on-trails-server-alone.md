---
title: "A new app develops on trails server alone: no Procfile.dev, no bin/dev"
status: draft
updated: 2026-12-09
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: plugin
packages: ["trailties", "vite-trails", "trails-tsc"]
deps: ["vite-hot-update-drives-the-reloader", "plugin-serves-client-assets-from-the-trails-server"]
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`trails new` writes `bin/dev` and a `Procfile.dev` holding
`web: bin/trails server` and `types: bin/trails build --watch`
(`packages/trailties/lib/generators/trails/app/templates/bin/dev.tt`,
`Procfile.dev.tt`), and `vite:install` adds `vite: bin/vite dev`
(`packages/vite-trails/templates/Procfile.dev`). The `types:` process watches
views (`watchViews`, `packages/trailties/lib/commands/build.ts:57-74`) and
re-runs the type check; it writes the autoload artifacts once, at start
(`build.ts:74`).

Rails 8 with jsbundling runs `bin/dev` over foreman. This is the deliberate
deviation RFC open question 1 asks about.

## Acceptance criteria

- [ ] `vite.config.ts.tt` turns the plugin's server mode on. This is the
      story that makes it the default, and it depends on reload and client
      assets both working under it.
- [ ] The default generated app has no `Procfile.dev` and no `bin/dev`, and
      its README's development instruction is `bin/trails server`.
- [ ] Under the plugin, a changed view is precompiled and served on the next
      request with no second process, by the plugin calling the same
      `watchViews` step.
- [ ] A rebuilt template module is loaded by the host's `import` under a
      fresh URL, as now. A test asserts that no emitted view module has a
      runtime import of an application file (RFC § "trails-tsc").
- [ ] The type check in watch mode remains available as
      `bin/trails build --watch`, run by hand or by the editor. The plugin
      does not run `tsc` unless RFC open question 8 is ruled (b) or (c).
- [ ] `vite:install` still writes its `Procfile.dev` line and `bin/vite` for
      an app that selects the separate-process mode. `AppGenerator#bin` no
      longer templates `Procfile.dev`.
- [ ] Generator tests assert the new file set. RFC 0142 stories
      `procfile-dev-written-by-an-install-step-not-app-generator-bin` and
      `chatter-example-typechecks-clean` are reported to the operator as moot
      or rewritten; this story does not change their status.
- [ ] `examples/twitter-clone` and `examples/chatter` follow.
