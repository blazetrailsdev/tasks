---
title: "rack-response-buffering-drops-an-async-body-close"
status: in-progress
updated: 2026-12-12
rfc: "0142-trailties-surfaced-deviations"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11380
claim: "2026-12-12T20:22:24Z"
assignee: "rack-response-buffering-drops-an-async-body-close"
blocked-by: null
closed-reason: null
---

## Context

`BodyProxy#close` answers a promise when its block is async, as the Executor's
`state.complete!` block is (`packages/actionpack/lib/action-dispatch/middleware/executor.ts:46`).
Every middleware and the Node handler await it. These synchronous callers
cannot yet, and drop it:

- `Rack::Response#buffered_body!` (`packages/rack/lib/response.ts:205-230`;
  `vendor/rack/v3.2.8/lib/rack/response.rb`) closes a body it has copied. It is
  reached from `write` and from `MockResponse`'s constructor
  (`packages/rack/lib/mock-response.ts:85`), so every rack-test and integration
  request goes through it.
- `Rack::Response#close`, and `finish` where the status has no entity body.
- `MockResponse#body`'s `ensure` (`mock-response.ts:116`).
- `ActionController::Metal#response=` / `set_response!`
  (`packages/actionpack/lib/action-controller/metal.ts:258-265`), an assignment.

A constructor may not hold a promise (CLAUDE.md, "Every promise has an owner"),
so `MockResponse` needs a `static async new`, which changes every caller in
rack, rack-test and their tests.

## Acceptance criteria

- `await`ing a MockResponse's construction settles the body's close, block
  included, before the next request of a rack-test session runs.
- Each site above awaits or returns the promise; none drops it.
- A test closes a `BodyProxy` with an async block through `MockRequest` and sees
  the block finished when the response is answered.
