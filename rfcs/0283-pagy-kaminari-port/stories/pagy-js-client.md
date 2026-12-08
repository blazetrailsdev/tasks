---
title: "Ship Pagy's browser client as @blazetrails/pagy/client"
status: draft
updated: 2026-12-08
rfc: "0283-pagy-kaminari-port"
cluster: pg-tooling
packages: ["pagy", "vite-trails"]
deps: ["pagy-vendor-and-package"]
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §3. Export `src/pagy.ts` unmodified (plus `pagy.d.ts`) as `@blazetrails/pagy/client`; serve the prebuilt `pagy{,.min}.js`/`pagy.mjs`. Ship `gem/stylesheets/{pagy,pagy-tailwind}.css`. `wand.js`/`ai_widget.js` are out (§5). Owns `version_test`: drop its load-time `require 'apps/index'`.

## Acceptance criteria

- A vite-trails app imports `@blazetrails/pagy/client` and `Pagy.init()` wires a `seriesNavJs` nav in a scratch test.
- `version_test`: `has version`, `config/pagy.rb` and the three JS-asset examples pass; the 6 repo-file checks are `PERMANENT-SKIP:` (§5).
- The two stylesheets are exported from the package.
