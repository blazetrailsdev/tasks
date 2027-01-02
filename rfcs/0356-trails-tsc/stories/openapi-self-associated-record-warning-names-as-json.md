---
title: "The OpenAPI recursion warning tells a self-associated record to render asJson"
status: draft
updated: 2027-01-02
rfc: "0356-trails-tsc"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`render({ json: post })` or `{ post }`, where the record has a self-association (`declare parent: Promise<Post | null>`), is rejected in `openapiDocument` (`packages/trails-tsc/lib/plugins/openapi.ts`, the `recursive` branch of the `pending` loop) with "(Post): it nests itself; declare it as an interface". A record cannot become an interface, so the advice is wrong. Found in the review of trails#12208 (finding 1 of its tenth review).

By reading, the cause is `shaped`: it returns false for a model with an `asJson` property, and a record's `asJson` is generic, so `encoded` skips it too. The generator then emits its own `#/definitions/` ref, which `truncated` rejects. Mutual associations (`Post` <-> `User`) should hit the same path; that was not run.

Related: `openapi-recursion-warning-names-the-as-json-return-type` changes the same message for a plain class. `openapi-nested-record-as-json-does-not-finish` must work first for the advice below to be safe inside a hash.

## Acceptance criteria

- For a record that nests itself through associations, the warning says to render `asJson({ only: [...] })` of the record.
- `openapi-record.test.ts` covers a self-association and a mutual one.
- No `#/definitions/` ref is left in the document.
