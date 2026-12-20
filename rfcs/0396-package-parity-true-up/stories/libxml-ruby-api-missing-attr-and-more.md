---
title: "libxml-ruby: add 20 missing API members across 2 files"
status: in-progress
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: libxml-ruby-api
packages:
  - "libxml-ruby"
deps: []
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11631
claim: "2026-12-20T17:50:52Z"
assignee: "libxml-ruby-api-missing-attr-and-more"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package libxml-ruby --missing --arity --inheritance` on a clean `pnpm build` of trails `3d2c9df2a7` reports these as missing.

- `attr.rb → attr.ts`
  - child? → isChild
  - doc? → isDoc
  - last? → isLast
  - ns? → isNs
  - namespaces → namespaces
  - parent? → isParent
  - prev? → isPrev
  - node_type_name → nodeTypeName
  - to_s → toString
- `document.rb → document.ts`
  - context → context
  - find → find
  - find_first → findFirst
  - node_type_name → nodeTypeName
  - document? → document?
  - docbook_doc? → isDocbookDoc
  - html_doc? → isHtmlDoc
  - document → document
  - file → file
  - io → io
  - string → string

## Acceptance criteria

- [ ] Implement each member with the upstream Ruby behaviour and a test that exercises it.
- [ ] `pnpm parity:api --package libxml-ruby --missing` no longer lists any of them.
