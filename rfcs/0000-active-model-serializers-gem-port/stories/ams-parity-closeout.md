---
title: "Close out parity and write the README"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: close
packages: ["active-model-serializers", "case-transform", "jsonapi-renderer", "app-parity"]
deps:
  [
    "jsonapi-renderer-documents",
    "ams-reflection-specs",
    "ams-cache-specs",
    "ams-json-api-included-specs",
    "ams-json-api-relationship-specs",
    "ams-json-api-transform-specs",
    "ams-controller-scope-and-namespace",
    "ams-controller-json-include",
    "ams-generators",
    "ams-test-serializer-assertions",
    "ams-deprecated-names",
    "openapi-knows-serializers",
  ]
deps-rfc: []
est-loc: 220
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Runs once everything else has landed.

## Acceptance criteria

- [ ] `pnpm parity:api` and `pnpm parity:test` are at 100% for the three packages, less the permanent rows in RFC § Non-goals. No baseline rows.
- [ ] The README opens with a serializer and `render({ json })`. It covers what is async, that names keep their Ruby spelling, the two cache warnings of RFC § 5, and that `jsonapiParse` without `only` accepts every attribute.
- [ ] The README's examples are type-checked.
- [ ] The three gems are in `packages/app-parity/lib/gem-registry.json`, in the root README's package list and on the website.
