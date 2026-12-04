---
title: "openapi: apply jbuilder key_format! to typed response shapes"
status: in-progress
updated: 2026-12-04
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: 2
pr: trails#11102
claim: "2026-12-04T17:27:23Z"
assignee: "trailmap-test-env-raises-on-openapi-drift"
blocked-by: null
closed-reason: null
---

## Context

trails-tsc's openapi plugin (`packages/trails-tsc/lib/plugins/openapi.ts`, `jbuilderShape`) types a jbuilder response body from its builder calls, but any `keyFormatBang` / `Jbuilder.keyFormat` use makes it warn and leave every jbuilder body untyped (`keyFormatted`). Rails jbuilder formats keys in `Jbuilder#_key` (`vendor/jbuilder/*/lib/jbuilder.rb`, `key_format!` / `KeyFormatter#format`), e.g. `camelize: :lower`.

## Acceptance criteria

- A template or global `keyFormatBang({ camelize: "lower" })` (and the other literal formatter options) is applied to emitted property names instead of dropping the schema.
- A non-literal formatter still warns and leaves the body untyped.
- Test in `packages/trails-tsc/test/plugins/openapi-formats.test.ts`.
