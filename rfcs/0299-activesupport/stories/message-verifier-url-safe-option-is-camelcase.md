---
title: "message-verifier-url-safe-option-is-camelcase"
status: in-progress
updated: 2026-12-15
rfc: "0299-activesupport"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11466
claim: "2026-12-15T19:49:22Z"
assignee: "message-verifier-url-safe-option-is-camelcase"
blocked-by: null
closed-reason: null
---

## Context

`ActiveSupport::MessageVerifier`'s options type spells Rails' `url_safe:` kwarg as the snake_case key `url_safe`
(`packages/activesupport/lib/message-verifier.ts:32`, read at `:68` as `urlSafe: options.url_safe`), against
`vendor/rails/v8.1.4.1/activesupport/lib/active_support/message_verifier.rb` `initialize(..., url_safe: false, ...)`.
`MessageEncryptor` takes the same key (`packages/activesupport/lib/message-encryptor.ts`). Root CLAUDE.md
"Casing is translated, never mirrored": a Ruby option key is camelCase in trails, so the key is `urlSafe`.

Callers passing `url_safe`: `packages/activerecord/lib/signed-id.ts` (signed_id.rb:94-104's
`MessageVerifier.new(secret, digest: "SHA256", serializer: JSON, url_safe: true)`),
`packages/trailties/lib/trailties/active-record.ts` (railtie.rb:334-351 legacy signed-id verifier),
`packages/activesupport/lib/messages/message-rotator-tests.ts`, and the tests in activesupport
(`message-verifier*.test.ts`, `message-encryptor.test.ts`, `messages/codec.trails.test.ts`) and globalid
(`verifier.test.ts`, `signed-global-id*.test.ts`, `global-identification*.test.ts`, `global-locator.test.ts`,
`fixture-set.trails.test.ts`). Surfaced in review of trails#11466.

## Acceptance criteria

- `MessageVerifier` and `MessageEncryptor` options take `urlSafe`; no `url_safe` key remains in their types.
- Every caller and test in the repo passes `urlSafe`; `grep -rn "url_safe" packages/*/lib packages/*/test --include=*.ts` finds only quoted Rails text.
- Touched tests pass; `pnpm parity:changed` is clean for activesupport, activerecord, trailties and globalid.
