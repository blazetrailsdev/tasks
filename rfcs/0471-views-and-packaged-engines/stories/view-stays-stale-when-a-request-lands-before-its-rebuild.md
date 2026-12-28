---
title: "A view stays stale when a request lands between its edit and its rebuild"
status: in-progress
updated: 2026-12-28
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: ["actionview"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11999
claim: "2026-12-28T22:26:27Z"
assignee: "view-stays-stale-when-a-request-lands-before-its-rebuild"
blocked-by: null
closed-reason: null
---

## Context

In two-process development (`bin/dev`, the default) a request that lands between saving a view and `bin/trails build --watch` rebuilding it leaves the old view on screen until the view is edited again.

Reproduced on a `trails new` scaffold app at trails 2ff1530bb9: with `trails server` and `bin/trails build --watch` running, edit the `<h1>` in `app/views/posts/index.html.tse`, request `/posts` at once, then keep requesting. The old heading was still served 8 seconds later. The same happens with a one-off `bin/trails build` after the request. If no request lands before the rebuild, the new view shows.

Cause: `ViewReloader#dirsToWatch` (`packages/actionview/lib/cache-expiry.ts`, mirroring `vendor/rails/v8.1.4.1/actionview/lib/action_view/cache_expiry.rb:60-66`) watches the resolver paths, `app/views`. The first request sees the source change, clears `DetailsKey` and loads the old compiled module again. The rebuild then writes only `.trails/views/**`, which nothing watches, so `isUpdated()` stays false. In Rails the source file is the template, so this window does not exist.

Server mode (`trailsPlugin({ server: true })`) is designed to avoid this: the plugin reports a changed template to `config.fileWatcher` only after its module is written (`packages/trailties/CLAUDE.md`, "The development host may be Vite's module runner"). It was not tested for this report.

## Acceptance criteria

- With `trails server` and `bin/trails build --watch` as separate processes, the first request after a view's compiled module is written renders the new view, including when an earlier request was served between the edit and the rebuild.
- `ViewReloader`'s methods keep their Rails names and bodies (`cache_expiry.rb:5-67`).
- A regression test edits a source view, serves a request, then writes the compiled module and expects the next render to change. It fails on the current code.
- The `pnpm trails build --no-check` line before `check_development inertia` in `scripts/generated-app-smoke.sh` (trails#11953) is removed. It exists only to work around this bug: without it, `bin/dev` serves the layout compiled before `inertia:install`, and the Inertia page stays blank.
