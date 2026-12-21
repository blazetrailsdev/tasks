---
title: "nokogiri: add 1 missing API members in Inheritance mismatches"
status: blocked
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: nokogiri-api
packages:
  - "nokogiri"
deps: ["nokogiri-html4-document"]
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: "2026-12-20T14:31:46Z"
assignee: "connection-pool-fork-tracker-defined-under-guard"
blocked-by: "needs nokogiri-html4-document: HTML5::Document < HTML4::Document (html5/document.rb:39) and HTML4 is unported"
closed-reason: null
---

## Context

`pnpm parity:api --package nokogiri --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `Inheritance mismatches`
  - html5/document.ts:Document: ruby<Document> ts<Node → Node>

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package nokogiri --missing` no longer lists any of them.
