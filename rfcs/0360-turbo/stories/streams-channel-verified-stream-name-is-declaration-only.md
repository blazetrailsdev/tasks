---
title: "streams-channel-verified-stream-name-is-declaration-only"
status: draft
updated: 2027-01-02
rfc: "0360-turbo"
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

Once `parity:api` reads a `declare` class property as a declaration without a body (`declare-class-property-is-not-extracted-as-bodyless`, RFC 0492), these names have only a `declare` in the file their Rails file maps to, so they count as declaration-only:

- `verifiedStreamNameFromParams` in `packages/turbo/lib/app/channels/turbo/streams-channel.ts`

Rails: `vendor/turbo-rails/v2.0.23/app/channels/turbo/streams/stream_name.rb:18` (`StreamName::ClassMethods`), ported in `streams/stream-name.ts`. Rails' `StreamsChannel` both extends and includes the module, and only the instance side is unmatched.

## Acceptance criteria

- [ ] The instance-side `verifiedStreamNameFromParams` is credited to the body in `stream-name.ts`.
- [ ] The names leave the `DeclOnly` column of `pnpm parity:api --package turbo-rails`, with no baseline row added.
