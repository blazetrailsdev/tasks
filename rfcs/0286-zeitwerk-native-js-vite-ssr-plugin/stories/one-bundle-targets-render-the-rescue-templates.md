---
title: "one-bundle-targets-render-the-rescue-templates"
status: done
updated: 2026-12-14
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11421
claim: "2026-12-14T03:26:13Z"
assignee: "mini-magick-fails-to-load-in-workerd"
blocked-by: null
closed-reason: null
---

## Context

Found in trails#11388. In a `cloudflare-worker` or `serverless-lambda` bundle an unmatched path answers an empty 500 where an unbundled application answers 404. `DebugExceptions` raises the `RoutingError`, then rendering it raises `ActionView::MissingTemplate: Missing template rescues/routing_error`, searched in `<bundle dir>/templates`.

`DebugView.RESCUES_TEMPLATE_PATHS` (`packages/actionpack/lib/action-dispatch/middleware/debug-view.ts:9`) is `new URL("./templates", import.meta.url)`. The plugin rewrites `import.meta.dirname` and `import.meta.filename` in a package file (`rewritePackageModule`, `packages/vite-plugin-trails/lib/plugin.ts`) but not `import.meta.url`, and it mounts no framework templates. Rails: `vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/middleware/debug_view.rb`, `RESCUES_TEMPLATE_PATHS`.

It shows only with `consider_all_requests_local`, as in the test and development environments.

## Acceptance criteria

- With `consider_all_requests_local`, an unmatched path answers 404 with the routing error page in both one-bundle targets, with no file system.
- `boots the %s bundle where no application file exists` in `packages/vite-plugin-trails/test/build.trails.test.ts` requests one unmatched path.
