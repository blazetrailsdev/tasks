---
title: "Refuse an OpenID assertion whose required fields are missing or unsigned"
status: in-progress
updated: 2026-12-22
rfc: "0399-omniauth-openid-via-npm"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 90
priority: 1
pr: trails#11724
claim: "2026-12-22T18:24:33Z"
assignee: "openid-assertion-required-signed-fields"
blocked-by: null
closed-reason: null
---

## Context

`OpenID::Consumer::IdResHandler#check_for_fields`
(`vendor/ruby-openid/v2.9.2/lib/openid/consumer/idres.rb:104-138`) refuses an
assertion that lacks `return_to`, `assoc_handle`, `sig`, `signed` or (OpenID 2)
`op_endpoint`, and one where a security-relevant field is present but not in
`openid.signed`. For OpenID 2 those are `return_to`, `identity`,
`response_nonce`, `claimed_id`, `assoc_handle` and `op_endpoint`; for OpenID 1,
`return_to` and `identity`. It raises
`ProtocolError, "\"claimed_id\" not signed"`, which becomes a FailureResponse.

npm `openid` 2.0.19 has no such check. `_checkSignature` and
`_checkSignatureUsingAssociation` (`openid.js:1003` on) only require
`openid.signed` and `openid.sig` to exist and check the HMAC over whatever
`openid.signed` lists. So an assertion from a provider that leaves `claimed_id`
or `response_nonce` out of its signed list is accepted, and a third party could
alter that field without breaking the signature. `claimed_id` becomes the
strategy's `uid`.

`Consumer#complete` in `packages/omniauth-openid/lib/rack/openid.ts` passes the
query straight to `verifyAssertion`. Found by reading both sources while closing
trails#11685; not reproduced with a test.

## Acceptance criteria

- [ ] `Consumer#complete` answers a `FailureResponse` with ruby-openid's
      message for each missing required field and each unsigned field that
      `check_for_fields` names, for the OpenID 1 and OpenID 2 namespaces, before
      npm verifies the assertion.
- [ ] A test in `packages/omniauth-openid/test/rack/` signs an assertion without
      `claimed_id` in `openid.signed` and gets a failure. It fails on the
      current code. `test/support/assertion.ts` builds signed assertions.
