---
title: "nokogiri: add 1 missing API members in Inheritance mismatches"
status: done
updated: 2026-12-23
rfc: "0396-package-parity-true-up"
cluster: nokogiri-api
packages:
  - "nokogiri"
deps: ["nokogiri-html4-document"]
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11759
claim: "2026-12-23T22:40:02Z"
assignee: "call-args-reads-a-frozen-string-literal-as-its-literal"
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
