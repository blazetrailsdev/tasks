---
title: "omniauth-failure-endpoint-strategy-examples"
status: in-progress
updated: 2026-12-20
rfc: "0376-omniauth-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11603
claim: "2026-12-20T00:10:16Z"
assignee: "omniauth-failure-endpoint-strategy-examples"
blocked-by: null
closed-reason: null
---

## Context

Split from `omniauth-spec-configuration` to keep that PR under the LOC ceiling.

`vendor/omniauth/v2.4.2/spec/omniauth/failure_endpoint_spec.rb:90-94` and `:103-137`: seven
examples that put an `ExampleStrategy` (`test/helper.ts`) in `omniauth.error.strategy`.

They expose a bug: `packages/omniauth/lib/failure-endpoint.ts` `strategyPathPrefix` and
`strategyNameQueryParam` read `.pathPrefix` / `.name` as properties, but on a Strategy both are
methods (`failure_endpoint.rb:35-47` calls `path_prefix` and `name`), so the redirect embeds the
function source. `ErrorStrategy` must type them as methods and both sites must call them.

## Acceptance criteria

- [ ] The seven examples are ported by name into `test/failure-endpoint.test.ts` and pass.
- [ ] `strategyPathPrefix` calls `pathPrefix()` and `strategyNameQueryParam` calls `name()`.
