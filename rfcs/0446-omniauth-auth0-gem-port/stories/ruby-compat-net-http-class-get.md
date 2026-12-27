---
title: "ruby-compat: Net::HTTP.start, get and get_response"
status: in-progress
updated: 2026-12-27
rfc: "0446-omniauth-auth0-gem-port"
cluster: auth0-groundwork
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11922
claim: "2026-12-27T04:15:12Z"
assignee: "ruby-compat-net-http-class-get"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 3. `OmniAuth::Auth0::JWTValidator#jwks` calls `Net::HTTP.get(jwks_uri)`
(`lib/omniauth/auth0/jwt_validator.rb:145-148` at `v3.2.0`).

`HTTP.get` is `get_response(...).body`, and `HTTP.get_response` takes either a host and a
path, or a URI and headers, and runs through `HTTP.start`
(`vendor/ruby/v3.3.11/lib/net/http.rb:802-828`). The `HTTP` class in
`packages/ruby-compat/lib/net/http.ts` has the instance methods `get` (`:634`) and
`requestGet` (`:669`), but none of the three class methods.

## Acceptance criteria

- [ ] `Net::HTTP.start`, `get_response` and `get` are ported from `net/http.rb`, with both
      argument forms, and `start`'s options hash.
- [ ] An `https` URI connects over TLS and checks the certificate.
- [ ] `get` returns the body whatever the status is, and does not follow a redirect, as
      Ruby's does.
- [ ] The connection is closed when the block raises.
- [ ] Tests run against a local server, covering both argument forms.
