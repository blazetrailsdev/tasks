---
title: "IAMCredentialsService builds its own Gaxios client instead of borrowing one through fromAPIKey"
status: draft
updated: 2026-12-19
rfc: "0298-activestorage"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`IAMCredentialsService` in `packages/activestorage/lib/service/gcs-service.ts` (trails#11584) needs an unauthenticated gaxios transport for its String and `{}`/nil `authorization` arms. `gaxios` is not a declared dependency of activestorage, so the field `client` borrows one: `new (new Storage().authClient.constructor)({}).fromAPIKey("").transporter`. That builds a throwaway `Storage` and a JWT client on every instance.

The gem builds its own HTTP client lazily under `client` (`google-apis-core-0.16.0/lib/google/apis/core/base_service.rb:154,268-270`).

## Acceptance criteria

- Operator OK to declare `gaxios` (already a transitive dep of `@google-cloud/storage` 8.4.0, `^7.1.4`) next to `@google-cloud/storage` in `packages/activestorage/package.json`, matching its optional-peer setup.
- `client` is built lazily as `new Gaxios()`, with no `Storage` or `fromAPIKey` detour.
- The GCS service tests still pass against fake-gcs-server.
