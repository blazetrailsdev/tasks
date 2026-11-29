---
title: "Label every TS declaration with its naming shape"
status: in-progress
updated: 2026-11-29
rfc: "0208-predicate-and-underscore-naming"
cluster: naming-shape-gate
packages: ["scripts"]
deps: ["rails-api-records-class-ivars"]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#10911
claim: "2026-11-29T18:28:40Z"
assignee: "naming-shape-labels-in-extract-ts-api"
blocked-by: null
closed-reason: null
---

## Context

The RFC's shape table (`rails-underscore`, `ivar`, `private-helper`, `receipted`, `invented`, `quoted-predicate`, `q-suffix`, `snake`, `js-protocol`) is stamped on the declarations `scripts/api-compare/extract-ts-api.ts` records (file, kind, visibility, JSDoc tags), by a pass `orchestrate.ts` runs once both the Ruby and TS extracts have finished. The Ruby pairing comes from `rails-api.json`, so `_createBang` pairs with `relation.rb` `_create!`, which the audit's grep misread. Parameters and object keys are not labelled. `then` is exempt from `js-protocol` (ruled 2026-10-26). An invented `_` name is labelled `invented` even when the `_` fallback candidate would credit it (ruled 2026-10-26). A quoted `"foo?"` declaration member is a `quoted-predicate` row. The generated-name table entries the audit found (`query.ts:21`, `primary-key.ts:207`) have since left main, because generated predicates are now `has*`.

## Acceptance criteria

- [ ] Each extracted declaration carries `shape`.
- [ ] Labels follow the RFC's first-match precedence (`receipted` > `rails-underscore` > `ivar` > `private-helper` > `q-suffix` > `quoted-predicate` > `js-protocol` > `invented` > `snake`). Unit tests cover the overlapping cases: a receipted ivar is `receipted`, and a Rails `_name` that is also an ivar name is `rails-underscore`.
- [ ] Unit tests cover every shape, including the bang/predicate pairing, ivar per-class lookup and the `then` exemption.
- [ ] On AR, the per-declaration counts match the audit after accounting for re-export copies (which the audit counted as sites) and the `@internal` tags RFC 0121 has added since: about 43 invented public, 47 ivar public untagged (+15 re-export copies), 0 quoted predicate.
