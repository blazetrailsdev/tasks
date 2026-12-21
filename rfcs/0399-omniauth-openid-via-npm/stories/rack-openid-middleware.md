---
title: "Port Rack::OpenID over npm openid"
status: in-progress
updated: 2026-12-21
rfc: "0399-omniauth-openid-via-npm"
cluster: oid-rack
packages: ["omniauth-openid"]
deps:
  - omniauth-openid-package-setup
deps-rfc: []
est-loc: 550
priority: null
pr: trails#11668
claim: "2026-12-21T13:42:43Z"
assignee: "omniauth-openid-vendor-sources"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 4. `vendor/rack-openid/v1.4.2/lib/rack/openid.rb`. Calls to
`OpenID::Consumer` become npm `RelyingParty`. Response wrappers keep the
`status`/`display_identifier` shape. Store adapter. Open question 2 is
deferred here.

## Acceptance criteria

- [ ] Every method of `rack/openid.rb` is ported, and `parity:api` is 100%
      for the file.
- [ ] SReg/AX/OAuth/PAPE fields are sent as npm extensions. The SReg/AX
      response readers exist for the strategy.
- [ ] Store adapter with an in-memory default.
- [ ] The RFC's open question 2 is decided: the option chosen is recorded in
      the PR and in the RFC changelog, and the RFC question is marked resolved.
- [ ] A test runs two `Rack::OpenID` instances with different stores at the
      same time, with an `await` between them during association. Each
      instance's association lands in its own store, or, under option (b),
      the documented single-store behavior holds.
- [ ] `test/test_rack_openid.rb` (1) passes.
