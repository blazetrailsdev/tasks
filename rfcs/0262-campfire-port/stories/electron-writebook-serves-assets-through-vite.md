---
title: "electron-writebook-serves-assets-through-vite"
status: in-progress
updated: 2026-12-14
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11441
claim: "2026-12-14T18:56:04Z"
assignee: "electron-writebook-serves-assets-through-vite"
blocked-by: null
closed-reason: null
---

## Context

The operator ruled on 2026-12-13 that both example apps serve images, stylesheets and sounds through Vite, with no `computeAssetPath` override. `examples/chat` was converted under `example-apps-override-compute-asset-path-for-propshaft`; `examples/electron-writebook` did not fit that PR's size limit and is this story.

What writebook has today:

- `examples/electron-writebook/app/helpers/application-helper.ts` overrides `computeAssetPath` to answer `/assets/<source>` instead of actionview's `/images/…`, `/stylesheets/…` (`vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/asset_url_helper.rb:270-273`), where Rails would have Propshaft's override.
- `examples/electron-writebook/vite.config.ts` has a `copyAssets` plugin that copies `app/assets/{images,stylesheets}` into `public/assets`, and builds `application.js` there under an unhashed name.
- `app/views/layouts/application.html.tse` keeps a hand-written list of 26 stylesheets, and about 130 view and helper lines call `imageTag`.

How chat does it: the assets live under `app/javascript/{images,stylesheets,sounds}`, `entrypoints/application.css` imports every stylesheet in the old order, `config/vite.json` sets `additionalEntrypoints`, and views call `viteImageTag("images/x.svg")`, `viteAssetUrl` and `viteStylesheetTag("application")`. Those helpers are async, so a TS helper that calls one becomes async.

Writebook also runs inside Electron and is built by `@blazetrails/vite-plugin-trails`, so its config is not a plain `vite-plugin-ruby` one. Check that the packaged app finds the manifest.

## Acceptance criteria

- `computeAssetPath` is not overridden in `examples/electron-writebook`, and its `@noRailsEquivalent` receipt is gone.
- The `copyAssets` plugin and the layout's stylesheet list are gone.
- Every image and stylesheet the layout links answers 200, held by a test like `examples/chat/test/integration/assets.trails.test.ts`.
- Writebook's test and system-test lanes pass, and the Electron build still shows its styles and icons.
