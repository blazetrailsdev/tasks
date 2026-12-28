---
title: "http-token-authentication test uses ruby-compat's Timeout, not a local copy"
status: draft
updated: 2026-12-07
rfc: "0291-actionpack"
cluster: null
packages: ["actionpack"]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Timeout.timeout` and `Timeout.Error` are ported (`packages/ruby-compat/lib/timeout.ts`).
The test that needed them still declares its own copy:
`packages/actionpack/test/action-controller/controller/http-token-authentication.test.ts:65`
defines a local `Timeout` that raises a bare `Error`, used at `:141`. Rails calls
the real one
(`vendor/rails/v8.1.4.1/actionpack/test/controller/http_token_authentication_test.rb:91-99`,
"authentication request with evil header"). Checked against trails `296bd62ad9` on 2026-12-28.

## Acceptance criteria

- [ ] `http-token-authentication.test.ts` imports `Timeout` from
      `@blazetrails/ruby-compat` and drops its local copy.
- [ ] The `Timeout.timeout` calls in `vendor/rails/v8.1.4.1/*/test` that are already ported with a
      vitest timeout or an ad-hoc guard are listed in the PR body. Convert those
      that fit and file the rest.
