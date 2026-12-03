---
title: "OpenAPI: Bookshelf serves its generated document and the website links it"
status: draft
updated: 2026-12-03
rfc: "0000-public-launch"
cluster: surfaces
packages: ["trails-tsc", "website"]
deps: [api-docs-in-rails-info]
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC 0261 built the `trails-tsc` `openapi` plugin; follow-ons `api-docs-in-rails-info` and `typed-fetch-helpers-for-stimulus` are open. Bookshelf lives at `packages/website/playground/templates/bookshelf/`.

## Acceptance criteria

- Bookshelf has JSON endpoints with typed `render({ json })` and the generated document is served at a stable path, including in the playground.
- The website has an OpenAPI page linking it and showing a two-line example of the typed `asJson` to schema path.
