---
title: "nokogiri: add 1 missing API members in Inheritance mismatches"
status: ready
updated: 2026-12-21
rfc: "0396-package-parity-true-up"
cluster: nokogiri-api
packages:
  - "nokogiri"
deps: ["nokogiri-html4-document"]
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package nokogiri --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `Inheritance mismatches`
  - html5/document.ts:Document: ruby<Document> ts<Node → Node>

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package nokogiri --missing` no longer lists any of them.
