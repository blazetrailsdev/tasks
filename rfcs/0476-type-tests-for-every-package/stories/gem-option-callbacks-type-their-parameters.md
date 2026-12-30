---
title: "Callbacks passed to jwt, oauth2, lograge, jbuilder and msgpack type their parameters"
status: in-progress
updated: 2026-12-30
rfc: "0476-type-tests-for-every-package"
cluster: never-types
packages: ["jwt", "oauth2", "lograge", "jbuilder", "msgpack", "zeitwerk", "pundit", "inertia"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#12084
claim: "2026-12-30T19:36:04Z"
assignee: "normalizes-rescue-from-and-deprecation-callbacks-infer-their-parameter"
blocked-by: null
closed-reason: null
---

## Context

The remaining gems with a callback parameter that an app cannot use unannotated, at trails `b4a4ce85df`.

Compiled, and fails on `never` (TS2339):

- `packages/jwt/lib/jwt.ts:50`: `jwks: async (options) => options.kidNotFound`. The gem passes a hash with `kid`, `kid_not_found` and `invalidate`.
- `packages/oauth2/lib/client.ts:62`: `extractAccessToken: (client, hash) => hash.access_token`.
- `packages/lograge/lib/ordered-options.ts:20` and `:27`: `customPayload((controller) => controller.request.host)`. Rails: `vendor/lograge/v0.16.0/lib/lograge/ordered_options.rb:8`.

Compiled, and fails as an implicit `any` (TS7006), because the block shares a rest parameter or an overload with other arguments:

- `packages/jbuilder/lib/jbuilder.ts:21`: `json.array(posts, (post) => …)` and `json.set("author", (json) => …)`.
- `packages/msgpack/lib/packer.ts:32` and `packages/msgpack/lib/unpacker.ts:32`: `registerType(1, Point, { packer: (p) => …, unpacker: (data) => … })`.

Found by the scan and not compiled, so reproduce first:

- `packages/oauth2/lib/response.ts:11` (`registerParser`, `vendor/oauth2/v2.1.0/lib/oauth2/response.rb:55`) and `packages/oauth2/lib/snaky-hash/extensions.ts:3`.
- `packages/zeitwerk/lib/loader/config.ts:21`: `onLoad` and `onUnload` (`vendor/zeitwerk/v2.8.1/lib/zeitwerk/loader/config.rb:280`).
- `packages/pundit/lib/rspec.ts:11`: `Description`.
- `packages/inertia/lib/testing.ts:145`: `validateWithBlock`.

## Acceptance criteria

- Each call above compiles with no annotation and the argument type its Ruby passes, or `unknown` where Ruby does not know it. `registerType` infers the packer's argument from the class.
- An annotated callback still compiles.
- Each package's type test holds a valid and an invalid use.
- Casts at the call of such a callback, like `block(element as never)` at `packages/jbuilder/lib/jbuilder.ts:309`, are removed where the new type makes them unneeded.
- If the PR goes over the LOC ceiling, ship whole packages and file the rest.
- Types only: no run-time change, and no `any` added.
