---
title: "jbuilder-partial-bang-render-sites"
status: in-progress
updated: 2026-12-04
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11081
claim: "2026-12-04T02:46:27Z"
assignee: "jbuilder-partial-bang-render-sites"
blocked-by: null
closed-reason: null
---

## Context

Found in review of trails#11068. `bindCheckedTypes` (`packages/trails-tsc/lib/build-views.ts`) types a partial's locals from its render sites, but `renderSite` matches only `render` / `this.render` / turbo-stream calls. A `.json.jbuilder` partial is reached through `json.partialBang(name, locals)` and `json.arrayBang(collection, { partial, as })`. Those are `partial!` / `array!` in `vendor/jbuilder` `lib/jbuilder/jbuilder_template.rb`, and the trails versions are in `packages/jbuilder/lib/jbuilder-template.ts`. Rails resolves those partials with the caller's formats (`actionview/lib/action_view/renderer/partial_renderer.rb`). Since trails#11068, render sites only bind locals into a partial of the caller's format, so jbuilder partials get no render-site locals today.

## Acceptance criteria

- `renderSite` recognises `json.partialBang(name, locals)`, `partialBang({ partial, locals })` and `json.arrayBang(collection, { partial, as })` in a `.json.jbuilder` shim.
- Their locals bind into the `.json.jbuilder` partial they name.
- Tests cover a `partialBang` local and an `arrayBang` collection element.
