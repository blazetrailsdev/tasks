---
title: "Encrypted session cookie is 28 bytes longer than Rails' (cookie_store overflow size 5654 vs 5626)"
status: draft
updated: 2026-12-15
rfc: "0291-actionpack"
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

Rails' `test_close_raises_when_data_overflows`
(`vendor/rails/v8.1.4.1/actionpack/test/dispatch/session/cookie_store_test.rb:186-193`)
expects `"_myapp_session cookie overflowed with size 5626 bytes"`. trails'
`packages/actionpack/test/action-dispatch/dispatch/session/cookie-store.test.ts`
("close raises when data overflows") expects 5654, 28 bytes more. The gap predates
trails#11474 (5640 vs Rails 5612 at v8.0.5.2), so the encrypted session cookie the
store writes is 28 bytes longer than Rails' for the same session (`check_for_overflow!`,
`middleware/cookies.rb:627-633`, now counts name + value in both).

## Acceptance criteria

- [ ] Find which part of the encrypted cookie payload (message metadata, serializer output, or base64 framing in `EncryptedKeyRotatingCookieJar#commit`) is 28 bytes longer than Rails' and converge it.
- [ ] The test expects 5626, Rails' value.
