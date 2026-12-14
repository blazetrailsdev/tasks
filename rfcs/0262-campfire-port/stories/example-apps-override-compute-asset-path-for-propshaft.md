---
title: "The example apps override computeAssetPath in place of Propshaft"
status: in-progress
updated: 2026-12-13
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11410
claim: "2026-12-13T21:46:04Z"
assignee: "campfire-script-and-performance-tests"
blocked-by: null
closed-reason: null
---

## Context

`examples/chat/app/helpers/application-helper.ts` and `examples/electron-writebook/app/helpers/application-helper.ts` each override `computeAssetPath` to answer `/assets/${source}`. Upstream has no such method in either app. It stands in for Propshaft's helper, which overrides `compute_asset_path` (`vendor/rails/v8.1.4.1/actionview/lib/action_view/helpers/asset_url_helper.rb:266-269`) to resolve a source to its digested path under `config.assets.prefix`.

- The stand-in ignores `options`, so `skip_pipeline` and the `type` directories (`ASSET_PUBLIC_DIRECTORIES`) have no effect.
- There is no digest, so a changed stylesheet or image keeps its URL across a deploy.
- `stylesheet_link_tag :all` is Propshaft's too. `examples/chat/app/views/layouts/application.html.tse` lists every stylesheet by name instead, Lexxy's four included.

Propshaft is out of scope (CLAUDE.md, "importmap-rails and propshaft are out of scope; JavaScript is served by Vite"), and nothing in actionview may name Vite. The images, stylesheets and sounds would have to go through Vite's manifest, or be ruled undigested static files.

The chat override is receipted `@noRailsEquivalent CONVERGEABLE` with this story's id. electron-writebook's says `PERMANENT`, which nothing ratifies.

## Acceptance criteria

- Neither app overrides `computeAssetPath`, or the operator has ruled on the static-asset path and both receipts cite that ruling.
- The images, stylesheets and sounds each layout links answer 200 from `trails server`.
- The layouts do not need a hand-kept stylesheet list, or the same ruling covers it.
