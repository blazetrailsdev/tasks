---
title: "OpenAPI generation does not finish for a record's asJson nested in a hash"
status: draft
updated: 2027-01-02
rfc: "0356-trails-tsc"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`render({ json: { post: post.asJson({ only: ["title"] }) } })` on a real `ActiveRecord::Base` model does not finish in `bin/trails openapi`. In the review of trails#12208 (finding 3 of its tenth review) that body alone was still running after 45 s, both on `main` and on that branch, and a run with a similar body ran out of memory at 4 GB on both. The same call at the root works: see `show` in `packages/trails-tsc/test/plugins/fixtures/record-as-json/app/controllers/posts-controller.ts`.

The cause is not established. Two things to check first: `print` in `packages/trails-tsc/lib/plugins/openapi.ts` writes an unshaped type with `checker.typeToString` under `NoTruncation`, which expands a record's mapped type in full; and `untypedModel` and `nestedModels` walk the members of the nested type. trails#12206 fixed an earlier heap exhaustion in the same test, from Temporal types TypeScript 5.9 could not resolve.

## Acceptance criteria

- The body above, and an array of such objects, are documented with only the selected attributes, in about the time the root call takes.
- `openapi-record.test.ts` covers a nested `asJson` call, and passes in the `trails-tsc Tests` lane without a larger heap.
