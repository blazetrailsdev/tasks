---
title: "Build and check the four SAML logout messages"
status: in-progress
updated: 2026-12-28
rfc: "0453-omniauth-saml-via-npm"
cluster: saml-adapter
packages: ["omniauth-saml"]
deps:
  - omniauth-saml-response-validations
deps-rfc: []
est-loc: 620
priority: null
pr: trails#11975
claim: "2026-12-28T04:25:50Z"
assignee: "omniauth-saml-logout-messages"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 5.4 to 5.6. The adapter's four logout classes, without the strategy that calls them:

| Class                         | Written over                          | Ruby                          |
| ----------------------------- | ------------------------------------- | ----------------------------- |
| `SloLogoutrequest` (received) | our own checks                        | `slo_logoutrequest.rb:33-345` |
| `Logoutresponse` (received)   | our own checks                        | `logoutresponse.rb:34-280`    |
| `Logoutrequest` (sent)        | node-saml `getLogoutUrlAsync`         | `logoutrequest.rb`            |
| `SloLogoutresponse` (sent)    | node-saml `getLogoutResponseUrlAsync` | `slo_logoutresponse.rb`       |

node-saml's validators cannot serve the first two: one requires an embedded signature, the other always inflates,
and the gem's specs post plain unsigned base64. Query-string signatures are checked with ruby-compat's `OpenSSL`,
as in ruby-saml's `utils.rb:211-250`. Decoding, size limits, DOCTYPE and schema checks come from
`omniauth-saml-verified-assertion` and `omniauth-saml-response-validations`.

## Acceptance criteria

- [ ] **`SloLogoutrequest` with a `Signature` parameter.** A good signature is accepted. A bad one, one from another
      key, one with an unknown `SigAlg`, and one whose `RelayState` was changed are rejected.
- [ ] Tests record that a LogoutRequest without a `Signature` parameter is valid, and that `Logoutresponse` ignores
      a bad signature when it is given no request parameters, as in ruby-saml.
- [ ] `security.lowercaseUrlEncoding` (`utils.rb:211-238`): a signature made over lowercase percent-encoding is
      accepted with it on and rejected with it off.
- [ ] `security.checkIdpCertExpiration` rejects a LogoutRequest signed with an expired certificate.
- [ ] Both received messages check the schema, and the issuer when `idpEntityId` is set. The request also checks
      `ID`, version, and `NotOnOrAfter` with `allowedClockDrift` (`slo_logoutrequest.rb:175-197`). The response also
      checks its status and `InResponseTo` against `matchesRequestId` (`logoutresponse.rb:113-132`). Each has a rejected case that asserts ruby-saml's message.
- [ ] `soft`: an invalid message makes `isValid` false and fills `errors` by default, and raises when `soft` is false.
- [ ] A DOCTYPE and a message over `messageMaxBytesize` are rejected, as for a response.
- [ ] `Logoutrequest#uuid` is the id in the message sent. The message carries `nameIdentifierValue` and
      `sessionindex` from the settings.
- [ ] `SloLogoutresponse` answers the id it is given, and goes to `idpSloResponseServiceUrl` when that is set.
- [ ] `logoutRequestsSigned` and `logoutResponsesSigned` each sign only their own message. The tests verify the
      signature with the public key.
- [ ] An empty `RelayState` appears in an unsigned URL and is left out of a signed one.
