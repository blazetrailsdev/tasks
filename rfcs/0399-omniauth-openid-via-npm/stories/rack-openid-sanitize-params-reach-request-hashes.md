---
title: "rack-openid-sanitize-params-reach-request-hashes"
status: in-progress
updated: 2026-12-21
rfc: "0399-omniauth-openid-via-npm"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11685
claim: "2026-12-21T19:50:53Z"
assignee: "omniauth-openid-strategy"
blocked-by: null
closed-reason: null
---

# Rack::OpenID#sanitize_params! must reach the request's cached param hashes

## Context

`vendor/rack-openid/v1.4.2/lib/rack/openid.rb:107-111` rewrites `' '` to `'+'`
in `openid.sig` and `openid.response_nonce` with `gsub!`. Ruby mutates the
String objects in place, so the fix reaches `rack.request.query_hash` /
`rack.request.form_hash`, and `complete_authentication`
(`rack/openid.rb:146-160`) later reads the repaired values through
`req.params`.

`packages/omniauth-openid/lib/rack/openid.ts` (`sanitizeParamsBang`) writes
the repaired string back into the hash it is given. `Rack::Request#params` in
`packages/rack/lib/request.ts` (`get params()`) answers a fresh merge of `GET`
and `POST`, and a JS string cannot be mutated (docs/porting/strings.md), so
the repair never reaches the cached hashes and a provider's base64 signature
with `+` reaches npm `openid` with spaces.

## Acceptance criteria

- [ ] A sig or nonce whose `+` arrived as a space verifies end to end through
      `Rack::OpenID#call`, by the route docs/porting/strings.md allows
      (for example writing back through `Rack::Request#update_param`, if that
      is the closest faithful shape), with the deviation receipted at the
      call site.
- [ ] A test in `packages/omniauth-openid/test/rack/` fails on the current
      code and passes after.
