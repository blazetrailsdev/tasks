---
title: "omniauth-openid-connect: keep a non-JSON token error body and sign with a string privateKey, as rack-oauth2 does"
status: draft
updated: 2026-12-28
rfc: "0391-omniauth"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

PR trails#11974 (RFC 0452) ported `omniauth_openid_connect` 0.8.2. Two behaviours of its rack-oauth2 adapter differ
from the gem, and RFC 0452 does not require either. Both are in
`packages/omniauth-openid-connect/lib/rack-oauth2/client.ts`:

1. **A token error whose body is not a JSON object drops the body** (`client.ts:116`,
   `isPlainHash(body) ? body : { error: "Unknown" }`). The gem keeps it:
   `raise Error.new(response.status, error: 'Unknown', error_description: response.body)`
   (`vendor/rack-oauth2/v2.3.0/lib/rack/oauth2/client.rb:239`). The gem's message is therefore
   `Unknown :: <body>`, and trails' is `Unknown`.
2. **A string `clientOptions.privateKey` raises `ArgumentError`** for `jwt_bearer` (`client.ts:178-185`). The gem
   passes it to `JSON::JWT#sign(private_key || secret)` (`client.rb:173`), and
   `vendor/json-jwt/v1.17.2/lib/json/jws.rb:69-70` picks `:HS256` for a String.

Reasons they were written this way, for triage: OmniAuth logs the error message, and the body could hold a token;
and a PEM passed as a string would be used as an HMAC secret. PR trails#11974 lists both under "Choices the operator
can overrule". If the operator keeps them, close this story with that ruling.

## Acceptance criteria

- [ ] A token error whose body is not a JSON object raises `ClientError` with `error: "Unknown"` and
      `error_description` set to the response body, as `client.rb:239` does.
- [ ] A string `clientOptions.privateKey` signs the `jwt_bearer` assertion with HS256, as `client.rb:173` and
      `jws.rb:69-70` do.
- [ ] The two tests in `test/openid-connect/client.trails.test.ts` (`:198`, `:296`) assert the gem's behaviour.
- [ ] The matching two bullets in the package README's "Differences from the gem" are removed.
