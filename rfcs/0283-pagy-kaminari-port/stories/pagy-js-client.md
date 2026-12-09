---
title: "Ship Pagy's browser client as @blazetrails/pagy/client"
status: in-progress
updated: 2026-12-09
rfc: "0283-pagy-kaminari-port"
cluster: pg-tooling
packages: ["pagy", "vite-trails"]
deps: ["pagy-vendor-and-package"]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11300
claim: "2026-12-09T18:19:02Z"
assignee: "pagy-js-client"
blocked-by: null
closed-reason: null
---

## Context

RFC §3. Export `src/pagy.ts` unmodified (plus `pagy.d.ts`) as `@blazetrails/pagy/client`; serve the prebuilt `pagy{,.min}.js`/`pagy.mjs`. Ship `gem/stylesheets/{pagy,pagy-tailwind}.css`. `wand.js`/`ai_widget.js` ship too: `Pagy.dev_tools` inlines them (§3). Owns `version_test`: drop its load-time `require 'apps/index'`.

## Acceptance criteria

- A vite-trails app imports `@blazetrails/pagy/client` and `Pagy.init()` wires a `seriesNavJs` nav in a scratch test.
- `version_test`: `has version`, `config/pagy.rb` and the three JS-asset examples pass; the 6 repo-file checks are `PERMANENT-SKIP:` (§5).
- The two stylesheets are exported from the package.
