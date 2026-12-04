---
title: "trailmap: frontend calls the trails-tsc --client output instead of fetch()"
status: closed
updated: 2026-12-04
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: openapi
packages: [trails-tsc]
deps: []
deps-rfc: []
est-loc: 400
priority: 3
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "trailmap is js"
---

## Context

The frontend half moved to `trailmap-frontend-uses-generated-client`. trails-tsc's `openapi --client` output stands in for `openapi-typescript` + `openapi-fetch`, so no new runtime dependency is added.

Split from `trailmap-frontend-typed-client` (trailmap#228 shipped the committed `tmp/openapi.json`, CI's `trails-tsc-views openapi --check`, and the drift check in dev and test). trailmap's frontend is plain JS: `app/assets/javascripts/{dashboard,deploys,external-prs,page-life,pane,rfc-actions}.js` make 21 `fetch()` calls, and there are no hand-written API types. trails-tsc already generates a typed client with `openapi --client` (`packages/trails-tsc/lib/plugins/openapi-client.ts`), so `openapi-fetch` (a new runtime dependency) is not needed.

## Acceptance criteria

- [ ] The fetching entrypoints are TypeScript and call the `--client` output instead of `fetch()`.
- [ ] CI checks that the generated client is current.
