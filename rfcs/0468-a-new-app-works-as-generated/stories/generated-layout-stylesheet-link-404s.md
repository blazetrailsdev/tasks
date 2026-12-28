---
title: "The stylesheet a generated app's layout links is served"
status: in-progress
updated: 2026-12-28
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11991
claim: "2026-12-28T19:17:22Z"
assignee: "generated-layout-stylesheet-link-404s"
blocked-by: null
closed-reason: null
---

## Context

Every page of a freshly generated app requests `/stylesheets/application.css` and gets a 404. Seen under `bin/dev` in three apps made for trails#11896 (React, Vue with Tailwind, Svelte); it was the only browser console error. The link comes from the layout `trails new` writes, not from the Inertia generator: `packages/trailties/lib/generators/trails/app/templates/app/views/layouts/application.html.tse.tt:21-27` renders `stylesheetLinkTag("application")`, and `app/assets/stylesheets/application.css` is generated, but nothing serves that file. Production was not checked.

Rails' layout is the same call (`vendor/rails/v8.1.4.1/railties/lib/rails/generators/rails/app/templates/app/views/layouts/application.html.erb.tt:20-27`), and Propshaft serves `app/assets/stylesheets`. In trails that job is Vite's (docs/porting/out-of-scope.md, "importmap-rails and propshaft are out of scope").

`generated-layout-hardcodes-undigested-asset-path` (trails#7378) made the layout call the helper; the helper's path still does not resolve. `image-tag-cannot-serve-app-assets-images` (RFC 0468) is the same gap for images.

## Acceptance criteria

- [ ] In a fresh `trails new` app, the stylesheet the layout links is served under `bin/dev`, and after an assets build in production, and a rule added to `app/assets/stylesheets/application.css` applies to the page.
- [ ] The layout still makes Rails' `stylesheetLinkTag` call, with both the Hotwire and the `--skip-hotwire` arm.
- [ ] A test requests the href the generated layout renders and fails on a 404.
