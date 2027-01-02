---
title: "omniauth-saml decrypts an EncryptedID and an EncryptedAttribute, as ruby-saml does"
status: in-progress
updated: 2027-01-01
rfc: "0489-package-rfc-tail"
cluster: null
packages: ["omniauth-saml"]
deps: []
deps-rfc: []
est-loc: 220
priority: null
pr: trails#12189
claim: "2027-01-01T21:21:51Z"
assignee: "actionmailbox-controller-tests-run-integration-test-callbacks"
blocked-by: null
closed-reason: null
---

## Context

ruby-saml decrypts an `EncryptedID` and an `EncryptedAttribute`; trails rejects both.

- Ruby: `vendor/ruby-saml/v1.18.1/lib/onelogin/ruby-saml/response.rb:158-160` (attribute), `:955-966` (`name_id_node`), `:1078` (`decrypt_nameid`), `:1086` (`decrypt_attribute`), and `slo_logoutrequest.rb:80-104` for a LogoutRequest.
- trails: `packages/omniauth-saml/lib/ruby-saml/response.ts:502` (`validateSupported`) and `slo-logoutrequest.ts:49` raise "An EncryptedID found, which is not supported".

RFC 0453 § 5.3 rejected them because node-saml does not read them. trails#12021 added
`Utils.decryptData` (`packages/omniauth-saml/lib/ruby-saml/utils.ts`), which decrypts any encrypted
element over `xml-encryption`, so node-saml is no longer the limit. Its verified assertion XML still
holds the encrypted element, so the plaintext comes from signed bytes.

Decryption is async and Ruby reads it lazily: decrypt during `isValid`, so `nameId` and `attributes` stay sync.

## Acceptance criteria

- [ ] `decryptNameid` and `decryptAttribute` exist on `Response`, and `decryptNameid` on `SloLogoutrequest`, as in ruby-saml.
- [ ] A response with an `EncryptedID` or an `EncryptedAttribute` in its signed assertion gives the decrypted `nameId` and attribute values.
- [ ] A LogoutRequest with an `EncryptedID` gives the decrypted `nameId`, which single logout compares with the session's.
- [ ] Only elements inside the bytes node-saml verified are decrypted for a response. The decrypted `NameID` goes through `validateNameId`.
- [ ] No private key, and the wrong key, are each rejected with a `ValidationError`.
- [ ] The README and `validateSupported` no longer list them as unsupported.
