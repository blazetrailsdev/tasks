---
title: "build-writes-route-types-without-app-views"
status: in-progress
updated: 2026-12-23
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11738
claim: "2026-12-23T00:25:01Z"
assignee: "app-package-entries-include-asset-pipeline-entry"
blocked-by: null
closed-reason: null
---

## Context

`packages/trails-tsc/lib/build-autoload.ts` `buildAutoload` writes `.trails/routes-augmentation.d.ts`
only through `buildViews`, which it calls once per existing `app/views` directory (the `views`
loop at the top). An application with no `app/views` gets no route-helper declarations from
`trails build`. Seen with `trails plugin new bukkits --mountable --api --skip-action-mailer` plus
`g scaffold product_line title:string` (trails#11679 review): the dummy has no `app/views`, so
`test/controllers/bukkits/product-lines-controller.test.ts` reports `productLinesUrl` missing.
The same holds for an `--api` application without views. Rails has no build step here: url
helpers exist once `routes.draw` runs (`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/routing/route_set.rb`
`url_helpers`).

## Acceptance criteria

- `trails build` writes `routes-augmentation.d.ts` whether or not `app/views` exists.
- A scaffold in a `--mountable --api --skip-action-mailer` plugin type-checks under `bin/trails build`,
  and `test/generators/engine-scaffold-typecheck.trails.test.ts` covers that shape.
