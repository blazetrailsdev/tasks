---
title: "OpenAPI: Bookshelf serves its generated document and the website links it"
status: draft
updated: 2026-12-03
rfc: "0000-public-launch"
cluster: surfaces
packages: ["trails-tsc", "website"]
deps: []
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

RFC 0261 (closed) built the `trails-tsc` `openapi` plugin, and its follow-ons `api-docs-in-rails-info` and `typed-fetch-helpers-for-stimulus` are done. No example app serves the document yet. Bookshelf lives at `packages/website/playground/templates/bookshelf/`.

## Acceptance criteria

- [ ] Bookshelf has JSON endpoints with a typed `render({ json })`, and serves its generated document at a stable path, in the playground too.
- [ ] The website has an OpenAPI page that links that document and shows the typed `asJson` → schema path in a short example.
