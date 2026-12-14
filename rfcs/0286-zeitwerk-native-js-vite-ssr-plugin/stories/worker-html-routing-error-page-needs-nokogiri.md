---
title: "worker-html-routing-error-page-needs-nokogiri"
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
claim: "2026-12-14T16:24:16Z"
assignee: "wasm-vips-needs-threads-workerd-does-not-have"
blocked-by: null
closed-reason: null
---

## Context

Found while doing `one-bundle-targets-render-the-rescue-templates`. Both one-bundle targets now carry the rescue templates, and the Lambda target answers an unmatched path with the HTML routing error page. In the Worker target the text page (an XHR) is served, but the HTML page raises `ActionView::Template::Error: unexpected class: Loofah::HTML5::DocumentFragment` and the request answers an empty 500: `routes/_route.html.tse` calls `simpleFormat` (`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/middleware/templates/routes/_route.html.erb:14-18`), which sanitizes through Nokogiri, and the Worker target bundles Nokogiri's extension empty (`NOKOGIRI_EXTENSION`, `packages/vite-plugin-trails/lib/plugin.ts`) until `nokogiri-extension-fails-in-workerd-runtime-wasm-compile` is done. It shows only with `consider_all_requests_local`.

## Acceptance criteria

- With `consider_all_requests_local`, an unmatched path answers 404 with the HTML routing error page in the Worker target.
- `boots the %s bundle where no application file exists` (`packages/vite-plugin-trails/test/build.trails.test.ts`) requests `/unmatched` without `x-requested-with` for both targets.
