---
title: "openid-provider-timeout-is-not-a-timeout-response"
status: draft
updated: 2026-12-29
rfc: "0402-omniauth-openid"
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

A provider that times out during `Consumer#complete` gives a `FailureResponse`,
where rack-openid gives a `TimeoutResponse`:
`timeout_protection_from_identity_server` rescues `Timeout::Error`
(`vendor/rack-openid/v1.4.2/lib/rack/openid.rb:151-154`, `:303-307`).

`isTimeout` in `packages/omniauth-openid/lib/rack/openid.ts` looks for the codes
`ECONNABORTED` and `ETIMEDOUT` on the error npm `openid` calls back with, and none
ever carries one. The `http.js` of 2.0.26 reports every failed request, a timeout
included, as `callback(null, {}, undefined, undefined)`, and `openid.js` turns that
into `{ message: "Invalid assertion response from provider" }` or a failed discovery.
2.0.19 dropped the axios error the same way, so this is not a regression of
trails#12005. The strategy's `RackOpenID.TimeoutResponse` arm
(`packages/omniauth-openid/lib/omniauth/strategies/open-id.ts:137`) is unreachable
for the same reason.

RFC 0399 § 3 keeps ruby-openid unported, so converge by wrapping npm, as the
association hooks in the same file do. Found by reading both sources during the
review of trails#12005; not reproduced against a slow provider.

## Acceptance criteria

- [ ] A provider that does not answer in time during `Consumer#complete`, in discovery
      or in `check_authentication`, makes `Rack::OpenID` set a `TimeoutResponse`.
- [ ] Any other failed request still gives a `FailureResponse`.
- [ ] `isTimeout` matches what the npm package or our wrapper really reports, or is gone.
- [ ] A test in `packages/omniauth-openid/test/rack/openid.trails.test.ts` covers the
      timeout and fails on the current code.
