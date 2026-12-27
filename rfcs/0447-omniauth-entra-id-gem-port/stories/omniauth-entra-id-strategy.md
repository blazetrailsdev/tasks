---
title: "Create @blazetrails/omniauth-entra-id: tenants, B2C, AD FS and tenant providers"
status: in-progress
updated: 2026-12-27
rfc: "0447-omniauth-entra-id-gem-port"
cluster: entra-strategy
packages: ["omniauth-entra-id"]
deps:
  - omniauth-provider-shared-setup
  - hashie-mash-respond-to-predicate-names
deps-rfc: []
est-loc: 750
priority: null
pr: trails#11923
claim: "2026-12-27T04:23:00Z"
assignee: "omniauth-entra-id-strategy"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 1, 2 and 4. `lib/omniauth/strategies/entra_id.rb:1-92` and `:138-140` at
`ba24e3d4`, and `spec/omniauth/strategies/entra_id_spec.rb:20-81`, `:146-495` and
`:871-890`.

`client` sets options from the provider each time it is called, including nested ones:
`options.authorize_params.prompt` and `.scope` come from the request (`:66-74`). In trails
two requests can overlap across an `await`. The strategy is copied for each request
(`packages/omniauth/lib/strategy.ts`, `call` and `initializeCopy`), so check that the
nested options are copied with it.

The certificate arm (`:38-44`) needs `OpenSSL::PKCS12` and belongs to
`omniauth-entra-id-certificate`. Until then a provider with only a certificate raises the
gem's `ArgumentError`, and the gap is recorded against that story.

## Acceptance criteria

- [ ] `packages/omniauth-entra-id` exists, is registered everywhere `omniauth-oauth2` is,
      is enrolled in the parity gates, and has a README that lists the behaviour in RFC
      § Design 5. Its `vendor/sources.ts` exclusions are gone.
- [ ] `provider("entra_id", options)` and `provider("entra_id", TenantProvider)` both
      work, and the callback path is `/auth/entra_id/callback`.
- [ ] The authorize and token URLs match the gem's for a tenant, no tenant, another base
      URL, a B2C policy, and AD FS set through either `adfs` or `isAdfs`.
- [ ] **State.** A callback whose `state` is missing or wrong fails with `csrf-detected`.
- [ ] Two overlapping requests with a different `prompt`, `scope` or tenant each send
      their own, and neither value is left for a later request.
- [ ] A provider with neither a secret nor a certificate raises the gem's error.
- [ ] The spec examples in the ranges above pass.
