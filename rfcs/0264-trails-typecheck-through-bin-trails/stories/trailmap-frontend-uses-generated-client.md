---
title: "trailmap-frontend-uses-generated-client"
status: draft
updated: 2026-12-01
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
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

Split from `trailmap-frontend-typed-client` (trailmap#228 shipped the committed `tmp/openapi.json`, CI's `trails-tsc-views openapi --check`, and the drift check in dev and test). trailmap's frontend is plain JS: `app/assets/javascripts/{dashboard,deploys,external-prs,page-life,pane,rfc-actions}.js` make 21 `fetch()` calls, and there are no hand-written API types. trails-tsc already generates a typed client with `openapi --client` (`packages/trails-tsc/lib/plugins/openapi-client.ts`), so `openapi-fetch` (a new runtime dependency) is not needed.

## Acceptance criteria

- [ ] The fetching entrypoints are TypeScript and call the `--client` output instead of `fetch()`.
- [ ] CI checks that the generated client is current.
