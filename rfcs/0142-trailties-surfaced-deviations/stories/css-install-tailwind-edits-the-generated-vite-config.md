---
title: "css-install-tailwind-edits-the-generated-vite-config"
status: draft
updated: 2026-12-13
rfc: "0142-trailties-surfaced-deviations"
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
closed-reason: null
---

## Context

`css:install:tailwind` (`packages/vite-trails/lib/tasks/css.rake.ts:42-49`) adds `tailwindcss()` to `vite.config.ts` only where the source matches `/plugins: \[\n/`. The generated config has its plugins on one line, `plugins: [trailsPlugin()],` (`packages/trailties/lib/generators/trails/app/templates/vite.config.ts.tt`), and `vite:install` writes `plugins: [RubyPlugin(), trailsPlugin()],`. Neither matches, so `trails new --css tailwind` prints "Add tailwindcss() ..." and leaves the app's CSS unprocessed.

Root CLAUDE.md, "importmap-rails and propshaft are out of scope", says the `css:install:<css>` task adds what Vite needs.

## Acceptance criteria

- `css:install:tailwind` adds `tailwindcss()` and its import to the config the generator writes, with and without `--dev-server=in-process`, before and after `vite:install`.
- A test runs the task over the generated `vite.config.ts`, not a hand-written fixture.
