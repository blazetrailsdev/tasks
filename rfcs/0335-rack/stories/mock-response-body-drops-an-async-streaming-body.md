---
title: "MockResponse#body drops the promise of an async streaming body"
status: draft
updated: 2026-12-12
rfc: "0335-rack"
cluster: null
packages: []
deps: []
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

`Rack::MockResponse#body` runs a callable body to completion before it reads the
buffer and closes the body: `@body.call(StringIO.new(buffer))`
(`vendor/rack/v3.2.8/lib/rack/mock_response.rb:92`), then `@body.close` in the
`ensure` (`:95`). The port is a synchronous getter. At
`packages/rack/lib/mock-response.ts:130` it calls
`rbProcCall(this._body, stream)` and drops the result, so for an `async`
streaming body:

- `stream.string()` and `close` run before the body has finished writing, and
  the truncated text is cached in `_bufferedBody`;
- a rejection is unhandled.

`body.close` is already covered: `raiseOnAsyncClose`
(`packages/rack/lib/response.ts`) gives the promise to a `Thread` and raises,
per CLAUDE.md, "Every promise has an owner". Found in review of trails#11380;
the dropped call is older than that PR.

## Acceptance criteria

- An `async` callable body has finished writing before `MockResponse#body`
  answers its text and before the body is closed, as at
  `mock_response.rb:90-96`. `MockResponse.new` is already async and is where
  that wait can go; if the getter must do it, it raises on a promise and never
  drops one.
- The callable body's promise always has an owner, and its rejection reaches
  the caller.
- A synchronous callable body behaves as before ("handles Proc bodies",
  "closes streaming bodies that respond to close").
- A trails test covers an `async` body that writes after an `await`, and one
  that rejects.
