---
title: "trails new can generate a server-mode app; the two-process default is unchanged"
status: in-progress
updated: 2026-12-13
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: plugin
packages: ["trailties", "vite-trails", "trails-tsc"]
deps: ["vite-hot-update-drives-the-reloader", "plugin-serves-client-assets-from-the-trails-server"]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11404
claim: "2026-12-13T20:35:59Z"
assignee: "trails-new-app-runs-on-trails-server-alone"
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

RFC open question 1 was amended on 2026-12-11: server mode is a second
supported way to run, not the default. Rails 8 with jsbundling runs `bin/dev`
over foreman, and the default generated app keeps doing so. The slug predates
the amendment; the story is the opt-in generator path.

## Acceptance criteria

- [ ] The default `trails new` output is unchanged: `bin/dev`,
      `Procfile.dev`, and `vite.config.ts.tt` with the plugin's server mode
      off.
- [ ] An opt-in `trails new` flag (name settled in review, e.g.
      `--dev-server=in-process`) turns server mode on in `vite.config.ts`,
      omits `bin/dev` and `Procfile.dev`, and makes the README's development
      instruction `bin/trails server`.
- [ ] Under server mode, a changed view is precompiled and served on the
      next request with no second process, by the plugin calling the same
      `watchViews` step.
- [ ] A rebuilt template module is loaded by the host's `import` under a
      fresh URL, as now. A test asserts that no emitted view module has a
      runtime import of an application file (RFC § "trails-tsc").
- [ ] The type check in watch mode remains available as
      `bin/trails build --watch`, run by hand or by the editor. The plugin
      does not run `tsc` unless RFC open question 8 is ruled (b) or (c).
- [ ] An existing app can switch either way by editing `vite.config.ts` and
      adding or removing `bin/dev`/`Procfile.dev`; the guide documents both.
- [ ] Generator tests assert both file sets. A boot test starts a generated
      app in each topology and gets a 200 with its assets.
- [ ] `examples/twitter-clone` and `examples/chatter` stay on the default;
      one example (or a test fixture app) runs in server mode in CI.
