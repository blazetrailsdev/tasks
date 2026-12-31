---
title: "test-response-inherits-body-and-from-response-passes-it-through"
status: draft
updated: 2026-12-31
rfc: "0291-actionpack"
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

Found while correcting `Response#body`'s type in trails#12126. Two parts of `TestResponse` differ from Rails.

**The declared type.** `packages/actionpack/lib/action-dispatch/testing/test-response.ts:7-9` and `packages/actionpack/lib/action-controller/test-case.ts:732-734` declare `get body(): string` by interface merging, on `TestResponse` and `LiveTestResponse`. Neither Rails class overrides `body` (`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/testing/test_response.rb:13-56`, `vendor/rails/v8.1.4.1/actionpack/lib/action_controller/test_case.rb:184-193`). Both inherit `Response#body`, whose last arm returns the stream (`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/http/response.rb:370-378`), and trails' `Response#body` (`packages/actionpack/lib/action-dispatch/http/response.ts:482`) is now typed `string | Response["stream"]`. The merged declaration is unchecked, so a streamed body is typed `string` when it is the stream.

**`from_response`.** Rails is one line, `new response.status, response.headers, response.body` (`test_response.rb:14-16`), and `Response#body=` wraps a String itself (`response.rb:385-389`). `TestResponse.fromResponse` (`test-response.ts:15-28`) adds an `Array.isArray` arm and otherwise passes `[String(response.body)]`, so a body that is neither an Array nor a string is stringified instead of reaching `body=`. It also adds an `instanceof Headers` arm that Rails does not have. Its one caller is `packages/actionpack/lib/action-dispatch/testing/integration.ts:410`.

Converged shape: `fromResponse` passes `response.status`, `response.headers` and `response.body` through, and the two test classes inherit `body` with its type from `Response`.

## Acceptance criteria

- `TestResponse` and `LiveTestResponse` no longer redeclare `body`; both inherit the type of `Response#body`.
- `TestResponse.fromResponse` passes `status`, `headers` and `body` to the constructor unchanged, as `test_response.rb:14-16` does, with no Array, String or Headers arm of its own.
- A test shows that a body which is neither a string nor an Array reaches `Response#body=` unchanged, and it fails on the current code.
- Callers that need a string narrow the value where they read it; no `as never` or `as any` is added.
