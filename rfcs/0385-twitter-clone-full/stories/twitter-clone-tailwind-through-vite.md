---
title: "twitter-clone-tailwind-through-vite"
status: closed
updated: 2026-12-30
rfc: "0385-twitter-clone-full"
cluster: null
packages:
  - "vite-trails"
deps:
  - twitter-clone-boots-through-vite-plugin-trails
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "RFC 0385 superseded by 0424-devise-gallery-example"
---

## Context

`bin/trails css:install:tailwind` (`packages/vite-trails/lib/tasks/css.rake.ts`)
adds `tailwindcss` and `@tailwindcss/vite`, writes
`app/javascript/entrypoints/application.css` (`@import "tailwindcss";`), imports
it from `application.js`, and adds `tailwindcss()` to `vite.config.ts`'s
plugins. It edits the config only when `plugins: [` is followed by a newline
(`css.rake.ts:38-50`); twitter-clone's current one-line `plugins:
[trailsPlugin()]` makes it print an instruction instead, so the config from
`twitter-clone-boots-through-vite-plugin-trails` must be in the generated
multi-line shape, or the task's skip arm filed as a bug if it is not.

## Acceptance criteria

- `bin/trails css:install:tailwind` has been run in `examples/twitter-clone`
  and edited `vite.config.ts` itself; its output is committed.
- Under `bin/trails server`, a page that uses a Tailwind utility class gets
  that class's rule from the served stylesheet (checked by the boot test
  `twitter-clone-boots-through-vite-plugin-trails` adds).
- `vite build` (`assets:precompile`) emits the stylesheet, and a production
  page links it.
