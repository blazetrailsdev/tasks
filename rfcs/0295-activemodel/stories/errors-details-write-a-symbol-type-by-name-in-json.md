---
title: "errors.details writes a Symbol type by its name in JSON"
status: draft
updated: 2026-12-28
rfc: "0295-activemodel"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`errors.details` holds the error type as `":blank"`
(`packages/activemodel/lib/error.ts` `details`), so `render json: errors.details`
writes `{"name":[{"error":":blank"}]}`. Rails writes `"error":"blank"`:
`Error#details` is `{ error: raw_type }.merge(…)`
(`vendor/rails/v8.1.4.1/activemodel/lib/active_model/error.rb:148-150`), where
`raw_type` is a Symbol, and JSON writes a Symbol by its name. RFC 0466 made the
hashes `Errors` answers data, keyed by `Symbol.for("name")`; the type inside
them still has the code-only spelling. This predates the RFC.

## Acceptance criteria

- [ ] `errors.details` in JSON writes `"error":"blank"` for a Symbol type and keeps the text of a String message.
- [ ] `added?` and `of_kind?` take the types they take today.
- [ ] A trails test that fails on the present code covers both.
