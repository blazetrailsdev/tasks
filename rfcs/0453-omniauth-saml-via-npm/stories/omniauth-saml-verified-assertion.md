---
title: "Verify and decrypt a SAML response, and return only the bytes a signature covers"
status: in-progress
updated: 2026-12-28
rfc: "0453-omniauth-saml-via-npm"
cluster: saml-adapter
packages: ["omniauth-saml"]
deps:
  - omniauth-saml-package-and-settings
deps-rfc: []
est-loc: 800
priority: null
pr: trails#11975
claim: "2026-12-28T04:25:25Z"
assignee: "omniauth-saml-verified-assertion"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 5.1 and 5.3. This is the security core of the port, so it is its own story. It ends
with one method on the adapter's `Response` that returns the verified assertion XML or raises
`OneLogin.RubySaml.ValidationError`. Nothing else in the package calls node-saml to validate.

- Ruby: `response.rb:56-80` (construction), `:510` (one assertion), `:563` (signed elements),
  `:873-953` (`validate_signature`), `saml_message.rb:86-108` (decoding and size limits),
  `lib/xml_security.rb` (fingerprint comparison).
- npm: `SAML#validatePostResponseAsync`, then `profile.getAssertionXml()`, which is the
  signed bytes. Do not use the methods marked `@deprecated` in `saml.d.ts`.
- Fixtures: the gem's `spec/support/*.xml` and ruby-saml's `test/responses/`, both vendored. Copy the ones used into
  the package's tests, since CI's unit-test job has no `vendor/`. Write each base64 file on one line: two of the
  wrapping files are 242 lines as they come.

**The trap.** With `wantAuthnResponseSigned: false`, node-saml ignores a broken Response signature
when the Assertion has a valid one. That is how `digest_mismatch.xml` and `invalid_signature.xml`
pass. The gem's specs reject both.

## Acceptance criteria

- [ ] `digest_mismatch.xml` and `invalid_signature.xml` are rejected; `example_response.xml`,
      `custom_attributes.xml` and `no_name_id.xml` pass this step. When the Response has a
      `Signature`, node-saml is told to require it.
- [ ] A response signed on the Response only, on the Assertion only, and on both is accepted. An
      unsigned response, an edited one, and one signed by another key are rejected.
- [ ] Signature wrapping is rejected: a forged sibling assertion, the signed assertion moved into
      another element, a signature copied onto a forged assertion, a `Signature` on any element
      other than the Response or Assertion, and ruby-saml's `response_wrapped`,
      `response_assertion_wrapped`, `signature_wrapping_attack`, `encrypted_new_attack`,
      `response_with_concealed_signed_assertion` and `multiple_signed` files.
- [ ] Certificate: one certificate and several (`idpCertMulti`) work, and a certificate embedded in
      the response is never trusted on its own.
- [ ] Fingerprint: the matching one is accepted and any other rejected, for each supported digest.
      The certificate compared is the one used to verify. A certificate that is only inside an
      encrypted assertion raises a message asking for `idpCert`.
- [ ] No certificate and no fingerprint is a rejection, never a pass.
- [ ] `checkIdpCertExpiration` rejects an expired certificate, and is off by default.
- [ ] Encrypted assertions decrypt with the right key and are rejected with the wrong key, with no key,
      and when neither the Response nor the decrypted assertion is signed. AES-192, `EncryptedID` and
      `EncryptedAttribute` raise messages that name them.
- [ ] XML handling: any `DOCTYPE` is rejected before node-saml sees the document. Tests cover an
      external entity and nested entities (`attackxee.xml`).
- [ ] A message over `messageMaxBytesize` is rejected both as received and after inflating, and
      inflating stops at the limit instead of finishing first.
- [ ] Deflated, plain base64 and raw XML input are all accepted, as in ruby-saml.
- [ ] A comment inside `NameID` cannot shorten the value (`response_node_text_attack*.xml.base64`).
- [ ] Every error from node-saml, xmldom or the parser comes out as the adapter's `ValidationError`.
