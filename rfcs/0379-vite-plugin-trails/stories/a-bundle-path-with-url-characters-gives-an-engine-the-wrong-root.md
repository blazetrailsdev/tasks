---
title: "a-bundle-path-with-url-characters-gives-an-engine-the-wrong-root"
status: draft
updated: 2026-12-29
rfc: "0379-vite-plugin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

A production bundle in a directory whose path contains `#`, `?` or `%` gives its engines the wrong root.

`rewritePackageModule` (`packages/vite-plugin-trails/lib/plugin.ts:325`) replaces the `import.meta.url` passed to `register` with `"file://" + packageDirname(...) + "/engine.js"`, without escaping the path. `Engine.register` (`packages/trailties/lib/engine.ts:97`) decodes it with `fileURLToPath`: `/srv/a#1/app` becomes `/srv`, `/srv/a%20b/app` becomes `/srv/a b/app`, and `/srv/100%/app` raises `URIError`. Rails sets `called_from` from `caller_locations`, a plain path with no decoding (`vendor/rails/v8.1.4.1/railties/lib/rails/engine.rb`, `inherited`).

Introduced by trails#11999, when the engines moved from `import.meta.dirname` to `import.meta.url`; found in its review. `register` still accepts a plain directory. `packages/browser-runtime/vite.ts` builds the URL the same way but from a fixed root, so it is not affected.

## Acceptance criteria

- [ ] For a registered `url` the plugin emits the plain directory (the `packageDirname(...)` call alone), so nothing is decoded.
- [ ] An engine in a bundle under a directory named `a#1`, `a%20b` or `100%` has that directory's package as its root, as Rails' `called_from` would.
- [ ] A test in `packages/vite-plugin-trails/test/` covers such a path and fails without the fix.
