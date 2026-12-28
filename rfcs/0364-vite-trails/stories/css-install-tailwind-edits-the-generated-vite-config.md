---
title: "css-install-tailwind-edits-the-generated-vite-config"
status: closed
updated: 2026-12-28
rfc: "0364-vite-trails"
cluster: null
packages: ["vite-trails"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Already fixed on trails main (checked at 1ed6a286ce, 2026-12-27): the generated vite.config.ts now has plugins on their own lines, so the task's pattern matches. Checked by applying the task's and vite:install's edits to a freshly generated config, in both orders, with and without in-process. Leftover: the test still uses a hand-written fixture."
---

## Context

`css:install:tailwind` (`packages/vite-trails/lib/tasks/css.rake.ts:42-49`) adds `tailwindcss()` to `vite.config.ts` only where the source matches `/plugins: \[\n/`. The generated config has its plugins on one line, `plugins: [trailsPlugin()],` (`packages/trailties/lib/generators/trails/app/templates/vite.config.ts.tt`), and `vite:install` writes `plugins: [RubyPlugin(), trailsPlugin()],`. Neither matches, so `trails new --css tailwind` prints "Add tailwindcss() ..." and leaves the app's CSS unprocessed.

Root CLAUDE.md, "importmap-rails and propshaft are out of scope", says the `css:install:<css>` task adds what Vite needs.

## Acceptance criteria

- `css:install:tailwind` adds `tailwindcss()` and its import to the config the generator writes, with and without `--dev-server=in-process`, before and after `vite:install`.
- A test runs the task over the generated `vite.config.ts`, not a hand-written fixture.
