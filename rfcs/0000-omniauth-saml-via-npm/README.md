---
rfc: "0000-omniauth-saml-via-npm"
title: "@blazetrails/omniauth-saml: port the omniauth-saml strategy over npm @node-saml/node-saml, which stands in for ruby-saml's cryptography"
status: draft
created: 2026-12-26
updated: 2026-12-26
owner: "@deanmarano"
packages:
  - omniauth-saml
  - nokogiri
clusters:
  - saml-groundwork
  - saml-adapter
  - saml-strategy
related-rfcs:
  - "0399-omniauth-openid-via-npm"
  - "0376-omniauth-gem-port"
  - "0391-omniauth"
  - "0259-near-complete-packages-to-100"
---

<!-- Unnumbered until merge: copy this dir to `rfcs/0000-your-slug`, keep `rfc:`
     as 0000-your-slug and the H1 below number-free. `scripts/finalize-rfc.mjs`
     swaps 0000 for the assigned number at merge. Never use a `draft-` prefix —
     `draft` is a lifecycle status, not a dir prefix (see top-level README). -->

# RFC — Sign in with SAML: `omniauth-saml` over npm `@node-saml/node-saml`

## Summary

Port `omniauth-saml` 2.2.5 (`OmniAuth::Strategies::SAML`) and its specs to a new package,
`@blazetrails/omniauth-saml`. The strategy is ported faithfully. `ruby-saml` is not ported: an
adapter with the ruby-saml surface the strategy calls stands in for it, over npm
`@node-saml/node-saml` 5.2.0.

**The npm package covers less than expected.** node-saml verifies signatures, decrypts assertions
and builds outgoing messages. It does not make most of the checks ruby-saml makes after the
signature, and it cannot serve the gem's single logout. The adapter therefore writes those checks
itself (§ 5). Open question 1 asks whether to go ahead on that basis; the recommendation is yes.

## Motivation

- **trails has no SAML sign-in**, and enterprise customers commonly require it.
- **It is a widely used gem.** RubyGems counted 68.7M downloads on 2026-12-26.
- **ruby-saml is large.** It is 4,736 library lines and 7,558 test lines, over REXML, which
  trails does not have.
- **The cryptography is the part not to write by hand.** Signature wrapping and parser confusion
  have produced critical advisories in ruby-saml and in the npm packages alike (§ 2).

## Design

### 1. Source

| Item            | Value                                                                             |
| --------------- | --------------------------------------------------------------------------------- |
| Repository, tag | `omniauth/omniauth-saml`, `v2.2.5` (2026-02-21)                                   |
| Commit          | `898288679f9688d2b491361786a2235ec1f706be`                                        |
| Licence         | MIT (`LICENSE.md`)                                                                |
| Library         | 363 lines in 4 files. `strategies/saml.rb` is 349, 263 of code                    |
| Specs           | 625 lines, 495 of code, 44 `it` blocks, plus a 28-line helper and 9 fixture files |
| Published gem   | Ships the spec files but **not `spec/support`**, which holds the fixtures         |
| Runtime deps    | `omniauth ~> 2.1`, `ruby-saml ~> 1.18`                                            |
| ruby-saml read  | `v1.18.1`, `8c395b5d75a2c4cd5516a705171b16a80cf19c35`, MIT, 22 library files      |

The gem is vendored from the tag, because the published copy lacks its fixtures. trails'
`omniauth` is 2.4.2, which meets the constraint. Unqualified line numbers below are in
`lib/omniauth/strategies/saml.rb` at the tag; `response.rb`, `settings.rb` and similar are in
`lib/onelogin/ruby-saml/`.

### 2. The npm package

| Item              | `@node-saml/node-saml`                                                                                                                        |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Version, licence  | 5.2.0, MIT                                                                                                                                    |
| Dependencies      | `@xmldom/xmldom` 0.8, `xml-crypto` 6, `xml-encryption` 3, `xml2js`, `xmlbuilder`, `xpath`, `@xmldom/is-dom-node`, and three `@types` packages |
| Runtimes          | Node 18 and later. It uses `crypto` and `zlib`, so not browsers. CommonJS; named ESM imports work                                             |
| Maintenance       | Active: two maintainers, last push 2026-12-26, 52 open issues                                                                                 |
| Open advisories   | None. `npm audit` on the installed tree reports 0                                                                                             |
| Past advisories   | CVE-2025-54419 and CVE-2025-54369 (critical, fixed 5.1.0), CVE-2023-40178, CVE-2022-39299                                                     |
| Dependencies' own | xml-crypto CVE-2025-29774 and CVE-2025-29775 (fixed 6.0.1); several xmldom advisories in 2026 (0.8.15 is clear); xml-encryption none          |

**Pin the exact version.** The 5.2.0 typings mark much of the class `@deprecated`, to become private
in the next major. The adapter uses only the public methods: `validatePostResponseAsync`,
`getAuthorizeUrlAsync`, `getLogoutUrlAsync` and `getLogoutResponseUrlAsync`.

For comparison, ruby-saml has had CVE-2024-45409, CVE-2025-25291, -25292, -25293, -54572, -66567 and
-66568; all are fixed in 1.18.1.

### 3. Package layout and parity

The layout copies `packages/omniauth-openid`:

- `lib/omniauth-saml.ts` is the entry. `lib/omniauth/strategies/saml.ts` and
  `lib/omniauth/strategies/saml/validation-error.ts` hold the ported code.
- `lib/ruby-saml/` is the adapter, one file per ruby-saml class that the strategy names:
  `settings`, `response`, `attributes`, `authrequest`, `logoutrequest`, `logoutresponse`,
  `slo-logoutrequest`, `slo-logoutresponse`, `metadata`, `validation-error`. The classes keep their
  Ruby names and the names of the methods the strategy calls, so the strategy reads as the gem does.
- `parity.config.ts` has two `sources`, `omniauth-saml` `v2.2.5` and `ruby-saml` `v1.18.1`, and one
  unit: `tsRoot` `lib/omniauth`, `privates: true`, `extraSurface: "rowless"`, `classPathSeats: true`.
- **The adapter is outside the unit**, so `parity:api` does not score it. Each exported class carries
  `/** @noRailsEquivalent PERMANENT */`. Its own `.trails.test.ts` files cover it.
- Every ruby-saml file is a `PERMANENT` `unportedFiles` row that names what replaces it, with the
  `covered()` helper from `packages/omniauth-openid/parity.config.ts:3`. In `vendor/sources.ts`,
  ruby-saml has `compareApi` and `compareTests` off with a reason, as `ruby-openid` does
  (`vendor/sources.ts:2173-2191`).
- The provider name is `saml`. Options are camelCase; failure keys are kebab-case (`invalid-ticket`).
  Session keys (`saml_uid`, `saml_session_index`, `saml_transaction_id`), request parameters
  (`SAMLResponse`, `RelayState`) and attribute names stay as spelled.

`omniauth-provider-shared-setup` (RFC 0451) is **not** a dependency. It vendors six other gems and
shares an OAuth provider for tests, and SAML needs neither. The specs sign in with fixture files.

### 4. Every call into ruby-saml, and what answers it

"Adapter" means code we write. "node-saml" names the public method behind it.

| Call                                                      | Line                   | Answered by                                                                          |
| --------------------------------------------------------- | ---------------------- | ------------------------------------------------------------------------------------ |
| `Response::AVAILABLE_OPTIONS`                             | `:14`                  | Adapter constant, the same ten names                                                 |
| `Authrequest.new`, `#create(settings, params)`            | `:55`, `:58`           | node-saml `getAuthorizeUrlAsync`                                                     |
| `OneLogin::RubySaml::ValidationError`                     | `:72`                  | Adapter class. Every node-saml and parser error is rethrown as this                  |
| `XMLSecurity::SignedDocument.new`, `REXML::XPath.first`   | `:80-81`               | `@blazetrails/nokogiri`                                                              |
| `Settings.new(options)`                                   | `:270`                 | Adapter: maps options (§ 6)                                                          |
| `settings.idp_cert_fingerprint`                           | `:170`                 | Adapter                                                                              |
| `Response.new(raw, opts)`, `#soft=`                       | `:169`, `:171`         | Adapter                                                                              |
| `response.is_valid?`                                      | `:173`                 | node-saml `validatePostResponseAsync` for the signature and decryption, then adapter |
| `response.attributes`, `#[]=`, `#[]`, `#all`              | `:136`, `:170`, `:176` | Adapter `Attributes`                                                                 |
| `response.name_id`, `#sessionindex`                       | `:174-175`             | Adapter, from the verified assertion only                                            |
| `Logoutresponse.new(…, matches_request_id:)`, `#validate` | `:220-222`             | Adapter. node-saml cannot (§ 5.4)                                                    |
| `SloLogoutrequest.new(…, get_params:)`, `#is_valid?`      | `:232-234`             | Adapter. node-saml cannot (§ 5.4)                                                    |
| `logout_request.name_id`, `#id`, `#errors`                | `:235`, `:241`, `:245` | Adapter                                                                              |
| `SloLogoutresponse.new.create(settings, id, nil, …)`      | `:242`                 | node-saml `getLogoutResponseUrlAsync`                                                |
| `Logoutrequest.new`, `#uuid`, `#create`                   | `:251`, `:255`, `:265` | node-saml `getLogoutUrlAsync`, with `generateUniqueId` returning the stored id       |
| `settings.name_identifier_value`, `#sessionindex` and `=` | `:257-263`             | Adapter                                                                              |
| `settings.sp_entity_id=`, `attribute_consuming_service`   | `:326-331`             | Adapter                                                                              |
| `Metadata.new.generate(settings)`                         | `:287`, `:291`         | Adapter. node-saml announces the wrong logout binding (§ 5.5)                        |

### 5. Behaviour differences

I ran node-saml 5.2.0 and ruby-saml 1.18.1 on the same 95 files: the gem's fixtures and ruby-saml's
own test responses. I also ran node-saml on messages I signed myself. "Probe" below marks what those
runs showed; the rest comes from reading both sources.

#### 5.1 Where node-saml is looser: signatures

| Difference                                                                                                                                                                                                                                                                                                    | What the adapter does                                                                                                                                      |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **A broken signature on the Response is ignored if the Assertion has a valid one.** ruby-saml checks the Response's signature first and stops there (`response.rb:878-893`). Probe: `digest_mismatch.xml` and `invalid_signature.xml` are **accepted**, and the gem's specs require `invalid_ticket` for both | If the Response element carries a `Signature`, pass `wantAuthnResponseSigned: true`. Probe: both are then rejected, and the three good fixtures still pass |
| A `Signature` elsewhere in the document is ignored. ruby-saml allows one only on the Response or the Assertion (`response.rb:563`). Probe: `response_invalid_signed_element` is accepted                                                                                                                      | Port `validate_signed_elements`                                                                                                                            |
| Assertions are counted only as direct children of the Response; ruby-saml counts them anywhere (`response.rb:510`)                                                                                                                                                                                            | Port `validate_num_assertion`                                                                                                                              |
| An unknown `signatureAlgorithm` silently signs with SHA-1. Probe: `sha999` produces `rsa-sha1`                                                                                                                                                                                                                | An allowlist in the settings mapping; anything else raises                                                                                                 |

node-saml does reject wrapping. In the probe it refused a forged sibling assertion, a signed assertion
moved into `Extensions`, a signature copied onto a forged assertion, an edited assertion, and ruby-saml's
wrapping fixtures.

#### 5.2 Where node-saml is looser: everything after the signature

Stock node-saml accepted a signed response with each of these faults (probe), or skips the check
(reading). ruby-saml rejects them all, so the adapter makes each check, with ruby-saml's message:

- status not `Success` while an assertion is present; `Version` other than 2.0; no `ID`;
- XML that does not match the SAML schema (`saml_message.rb:65`);
- wrong or empty `Destination`; wrong subject-confirmation `Recipient` (node-saml only logs both);
- no `Conditions`, no `AuthnStatement`, no bearer confirmation;
- an expired `SessionNotOnOrAfter`;
- an empty `NameID`, a missing one when `security.wantNameId` is set, or a wrong `SPNameQualifier`;
- a wrong or missing issuer when only the Assertion is signed;
- a `DOCTYPE`. node-saml does not expand entities, internal or external, but it lets the declaration
  through;
- a message over `message_max_bytesize`, before or after inflating.

**Rule: the user's identity comes only from verified bytes.** The adapter reads `NameID`, the attributes,
the session index, conditions, audience and subject confirmation from `profile.getAssertionXml()`,
which returns the bytes the signature covers. It reads only the Response's own attributes, `Status` and
`Issuer` from the received document. This matters because the adapter parses with `@blazetrails/nokogiri`
and node-saml with xmldom, and two parsers disagreeing about one document is how CVE-2025-25291 worked.

#### 5.3 Where node-saml is stricter

These reject a response ruby-saml would accept. Each stays rejected, with a clear message.

| Difference                                                                              | Why it stays                                                      |
| --------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| A `SubjectConfirmationData` with no `NotOnOrAfter` (probe)                              | SAML Profiles § 4.1.4.2 requires it for a bearer confirmation     |
| A signature whose reference URI is empty (probe)                                        | It names no element, which is what wrapping relies on             |
| More than two transforms, or two signatures on one element                              | The same                                                          |
| AES-192, CBC and GCM (probe)                                                            | xml-encryption has no AES-192. AES-128, AES-256 and 3DES work     |
| RSA-SHA384                                                                              | xml-crypto has no such algorithm. SHA-1, SHA-256 and SHA-512 work |
| `want_assertions_signed` with a signed Response also verifies the Assertion's signature | ruby-saml checks only that it is present                          |

node-saml's own audience, issuer, clock and `InResponseTo` checks are turned off (`audience: false`, no
`idpIssuer`, `acceptedClockSkewMs: -1`, `validateInResponseTo: never`). They differ from ruby-saml's, and
the adapter makes them.

The adapter also covers two input forms node-saml cannot read. It inflates a deflated response and accepts
raw XML, then hands node-saml base64 (probe: `valid_response.xml.base64` is deflated, and node-saml
fails on it).

**Encrypted parts.** Encrypted assertions work. node-saml drops an `EncryptedAttribute` without a word
(probe), and does not read an `EncryptedID`. The adapter raises for both.

**Fingerprint.** node-saml only takes certificates. In fingerprint mode the adapter reads the certificate
from the signature under test, compares its digest with `idpCertFingerprint`, and passes that certificate
as `idpCert`. If the only certificate is inside an encrypted assertion, it raises and asks for `idpCert`.

#### 5.4 Single logout

node-saml cannot answer the gem's logout calls:

- `validatePostRequestAsync` requires an embedded signature, and `validateRedirectAsync` always inflates.
  The gem's specs post plain, unsigned base64 messages and expect them to be accepted.
- The strategy passes the request parameters only to `SloLogoutrequest`, never to `Logoutresponse`.

So the adapter parses and validates both messages, using ruby-compat's `OpenSSL` for the query-string
signature.

#### 5.5 Outgoing messages

- node-saml signs whenever it has a private key. The gem signs per message type
  (`authn_requests_signed` and so on), so the adapter passes the key only when that type is to be signed.
- node-saml adds a default `RequestedAuthnContext`; the adapter turns it off unless `authnContext` is set.
  It always writes `ProtocolBinding` (HTTP-POST) and a `NameIDPolicy`; ruby-saml writes each only when set.
  Both are valid and are kept.
- An empty `RelayState` is dropped by node-saml and kept by ruby-saml. The gem's specs look for `RelayState=`,
  so the adapter adds it back to an unsigned URL. A signed URL omits it, since the signature would not cover it.
- node-saml's metadata always announces the logout service as HTTP-POST; ruby-saml's default is
  HTTP-Redirect. The adapter writes the metadata itself, following `metadata.rb`.

#### 5.6 What the gem does not do

Recorded, not invented. The port matches the gem on each:

- **No replay protection.** The same response is accepted twice while it is valid.
- **No link between a response and a request.** The strategy never stores the AuthnRequest's id.
  `InResponseTo` is checked only against a static `matchesRequestId` option. So sign-in started by the
  identity provider is accepted.
- **The callback's `RelayState` is not read.** Only the logout one is, and it is validated (`:184-200`).
- **An unsigned logout message is accepted.** A LogoutRequest's signature is checked only when a
  `Signature` parameter is present (`slo_logoutrequest.rb:281`), and its `NameID` must equal the session's
  (`:235`). A LogoutResponse's signature is never checked. The gem's specs depend on both.
- **The issuer is not checked** unless `idpEntityId` is set, nor the audience unless `spEntityId` is.

### 6. Every option

An unsupported option raises `SettingError` naming it when the settings are built. An option name that
neither the strategy nor ruby-saml knows is ignored, as `Settings#initialize` does (`settings.rb:22-28`).

**The strategy's own options**, all ported as written: `nameIdentifierFormat`,
`idpSsoServiceUrlRuntimeParams`, `requestAttributes`, `attributeServiceName`, `attributeStatements`,
`sloDefaultRelayState`, `sloEnabled`, `sloRelayStateValidator`, `uidAttribute`, `idpSloSessionDestroy`.

**Response options**, all handled by the adapter's validation: `allowedClockDrift`,
`checkDuplicatedAttributes`, `matchesRequestId`, `skipAudience`, `skipAuthnstatement`, `skipConditions`,
`skipDestination`, `skipRecipientCheck`, `skipSubjectConfirmation`.

**ruby-saml settings:**

| Option                                                                                                                       | Result                                                                           |
| ---------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `idpSsoServiceUrl` (and `idpSsoTargetUrl`)                                                                                   | Mapped: `entryPoint`                                                             |
| `idpSloServiceUrl` (and `idpSloTargetUrl`), `idpSloResponseServiceUrl`                                                       | Mapped: `logoutUrl`, one instance per message                                    |
| `spEntityId` (and `issuer`)                                                                                                  | Mapped: `issuer`. Also the audience, checked by us                               |
| `assertionConsumerServiceUrl`                                                                                                | Mapped: `callbackUrl`. Also the destination and recipient, checked by us         |
| `idpCert`, `idpCertMulti.signing`                                                                                            | Mapped: `idpCert`, one or several                                                |
| `idpCertFingerprint`, `idpCertFingerprintAlgorithm`                                                                          | Handled by us (§ 5.3)                                                            |
| `privateKey`, `certificate`, `spCertMulti` with one decryption key                                                           | Mapped: `privateKey`, `publicCert`, `decryptionPvk`                              |
| `nameIdentifierFormat`, `spNameQualifier`                                                                                    | Mapped: `identifierFormat`, `spNameQualifier`                                    |
| `passive`, `forceAuthn`, `attributesIndex`                                                                                   | Mapped: `passive`, `forceAuthn`, `attributeConsumingServiceIndex`                |
| `authnContext`, `authnContextComparison`                                                                                     | Mapped: `authnContext`, `racComparison`                                          |
| `compressRequest: false`                                                                                                     | Mapped: `skipRequestCompression`                                                 |
| `nameIdentifierValue`, `sessionindex`, `idpNameQualifier`                                                                    | Mapped: the `user` passed to `getLogoutUrlAsync`                                 |
| `idpEntityId`, `messageMaxBytesize`, `soft` (the strategy overrides it, except for an incoming LogoutRequest)                | Handled by us                                                                    |
| `singleLogoutServiceUrl`, `singleLogoutServiceBinding` (and the `assertionConsumerLogout…` names), `certificateNew`          | Handled by us, in the metadata                                                   |
| `security.authnRequestsSigned`, `logoutRequestsSigned`, `logoutResponsesSigned`                                              | Handled by us: whether that message gets the key                                 |
| `security.digestMethod`, `signatureMethod`                                                                                   | Mapped for SHA-1, SHA-256 and SHA-512. The default stays SHA-1, as in ruby-saml  |
| `security.wantAssertionsSigned`                                                                                              | Mapped: `wantAssertionsSigned`                                                   |
| `security.wantNameId`, `checkIdpCertExpiration`, `checkSpCertExpiration`, `strictAudienceValidation`, `lowercaseUrlEncoding` | Handled by us                                                                    |
| `security.wantAssertionsEncrypted`                                                                                           | Handled by us. ruby-saml uses it only to advertise a certificate in the metadata |
| `idpAttributeNames`, `validUntil`                                                                                            | Stored. ruby-saml stores them and never reads them either                        |
| `doubleQuoteXmlAttributeValues`                                                                                              | No effect needed: the output always uses double quotes                           |
| `nameIdentifierValueRequested`, `authnContextDeclRef`                                                                        | **Raises**: node-saml cannot send them                                           |
| `protocolBinding` or `assertionConsumerServiceBinding` other than HTTP-POST                                                  | **Raises**                                                                       |
| `idpSsoServiceBinding` or `idpSloServiceBinding` of HTTP-POST, or `security.embedSign`, with signing on                      | **Raises**: ruby-saml embeds the signature, node-saml signs the URL              |
| `compressResponse: false`, `checkMalformedDoc: false`                                                                        | **Raises**                                                                       |
| `security.metadataSigned`                                                                                                    | **Raises**                                                                       |
| `security.digestMethod` or `signatureMethod` of SHA-384, or any other value                                                  | **Raises**                                                                       |
| `spCertMulti` with several decryption keys                                                                                   | **Raises**                                                                       |

A `security` hash replaces the defaults rather than merging into them (`settings.rb:13-20`). A missing key
therefore reads as off, and the adapter keeps that.

**Who tests what.** `omniauth-saml-package-and-settings` tests every **Mapped** and **Raises** row, and the two settings
it can finish itself. Each other "Handled by us" setting is tested in the story that writes its behaviour:

| Setting                                                                                                                                                                                                       | Story                                |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| `security.checkSpCertExpiration`, unknown option names                                                                                                                                                        | `omniauth-saml-package-and-settings` |
| `idpCertFingerprint`, `idpCertFingerprintAlgorithm`, `messageMaxBytesize`, `security.checkIdpCertExpiration`                                                                                                  | `omniauth-saml-verified-assertion`   |
| `idpEntityId`, `security.wantNameId`, `security.strictAudienceValidation`, all response options                                                                                                               | `omniauth-saml-response-validations` |
| `security.authnRequestsSigned`, `security.wantAssertionsEncrypted`, `certificateNew`, `singleLogoutServiceUrl`, `singleLogoutServiceBinding` and their older names                                            | `omniauth-saml-sign-in-strategy`     |
| `security.logoutRequestsSigned`, `security.logoutResponsesSigned`, `security.lowercaseUrlEncoding`, `soft`, and `idpEntityId`, `messageMaxBytesize` and `security.checkIdpCertExpiration` for logout messages | `omniauth-saml-logout-messages`      |

### 7. Async

node-saml's methods return promises, so `requestPhase`, `callbackPhase`, `otherPhase`, `handleResponse`,
`handleLogoutRequest`, `handleLogoutResponse` and `generateLogoutRequest` are async, as the base strategy's
phases already are (`packages/omniauth/lib/strategy.ts:310-317`). So are the adapter's `create` and
`isValid`.

- `Response.new` does no asynchronous work; decryption moves into `isValid`. The strategy reads
  `name_id` only after calling it (`:173-174`), so the order is unchanged. Reading `nameId` or
  `sessionindex` before `isValid` has resolved raises.
- The strategy writes `attributes["fingerprint"]` **before** `is_valid?` (`:170`). `attributes` therefore
  starts empty and writable, and `isValid` adds the verified attributes to it.
- `sloRelayStateValidator`, `sloDefaultRelayState` and `idpSloSessionDestroy` are user callbacks and are
  awaited. **A validator that returns a promise must never count as true**; this has its own test.

### 8. What trails lacks

| Gap                                                                                                                  | Story                                      |
| -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `Nokogiri::XML::Schema`. `packages/nokogiri/parity.config.ts:25` calls it "not called by trails"; this port calls it | `nokogiri-xml-schema-validates-a-document` |

I searched existing stories: none covers it. libxml2's schema functions are already exported by
`packages/libxml2-wasm` (`wasm/exported-functions.txt`). The rest is present: `Zlib::Inflate` with raw
window bits, `OpenSSL::X509::Certificate`, `Digest`, `CGI`, `URI::Generic#relative?` and
`Rack::Utils.build_query`.

### 9. The schema files

ruby-saml validates each message against `lib/schemas/saml-schema-protocol-2.0.xsd`, which imports three more
files. Verbatim, the four are 1,030 lines, more than a whole story's budget. The package ships copies with comments
and line breaks removed, one line each, written by a small script from the vendored ones. I checked that both
versions accept the gem's sample response and reject a changed one. ruby-saml's other eight schema files are not
shipped, since none is needed at run time.

The metadata test needs its own set. `saml-schema-metadata-2.0.xsd` imports four files by relative path: `xml.xsd`
and three of the shipped ones. The same script writes all five into one test fixture directory, five lines in all, so
every import resolves there. I checked that this set accepts metadata from ruby-saml and rejects a changed copy.

## Non-goals

- **OpenID Connect.** It is a separate RFC, `omniauth-openid-connect-via-npm`. The two share no code and can
  ship in either order.
- **The whole `OneLogin::RubySaml::Response` API.** The gem's README tells apps they may use
  `extra.response_object` in a controller. The port exposes the adapter's `Response` there. It has the methods in
  § 4 and no others, and the package README says so.
- **`IdpMetadataParser`.** ruby-saml has it; the strategy never calls it.
- **Acting as an identity provider.** The gem does not.
- **Hardening beyond the gem.** § 5.6 lists what the gem leaves out. An app that needs replay protection
  or requests tied to responses needs a feature the gem does not have.

## Alternatives considered

- **Port ruby-saml over `@blazetrails/nokogiri`.** See open question 1.
- **node-saml's `profile` as the response object.** Not chosen: it skips the checks in § 5.2 and flattens
  attributes, so multi-value attributes read differently.
- **`xml-crypto` and `xml-encryption` directly.** Less code to depend on, but we would own the code that
  decides which element a signature covers. That is where the critical advisories have been.
- **`samlify` 2.15.** It uses the same two crypto libraries and maps no better onto the gem's surface.

## Rollout

| Phase | Story                                      | Scope                                                         | est-loc | deps                                                                           |
| ----: | ------------------------------------------ | ------------------------------------------------------------- | ------: | ------------------------------------------------------------------------------ |
|     1 | `nokogiri-xml-schema-validates-a-document` | `Nokogiri::XML::Schema` and its tests                         |     850 | —                                                                              |
|     1 | `omniauth-saml-package-and-settings`       | Vendoring, package, parity config, schema files, every option |     830 | —                                                                              |
|     2 | `omniauth-saml-verified-assertion`         | Signature, fingerprint, decryption, malformed input           |     800 | `omniauth-saml-package-and-settings`                                           |
|     3 | `omniauth-saml-response-validations`       | Every check after the signature; `Attributes`                 |     950 | `omniauth-saml-verified-assertion`, `nokogiri-xml-schema-validates-a-document` |
|     4 | `omniauth-saml-sign-in-strategy`           | The strategy's request and callback phases, and metadata      |     930 | `omniauth-saml-response-validations`                                           |
|     4 | `omniauth-saml-logout-messages`            | The four logout messages, sent and received                   |     620 | `omniauth-saml-response-validations`                                           |
|     5 | `omniauth-saml-single-logout`              | The strategy's logout, in both directions                     |     500 | `omniauth-saml-sign-in-strategy`, `omniauth-saml-logout-messages`              |

Total: 5,480 lines. Each estimate counts the library and spec lines ported, the adapter code, tests for the rejected
cases, and the fixtures that must be committed because CI's unit-test job has no `vendor/`. Every story is under the
1,000-line ceiling. Nothing outside this RFC blocks it.

## Verification

- `parity:api` reports 100% of the gem's methods, private ones included.
- `parity:test` matches all of the gem's examples.
- Every row of § 5.1 and § 5.2 has a test that rejects the bad message and accepts the good one.
- Every row of § 6 marked **Raises** has a test.

## Open questions

1. **Is node-saml still the right base, now that the adapter does most of the checking?**
   (a) Go ahead as written: about 5,480 lines, with the signature and decryption code kept upstream.
   (b) Port ruby-saml itself over `@blazetrails/nokogiri`: 4,736 library and 7,558 test lines, scored by
   the parity gates and closest to Ruby. trails would then own XML signature verification.
   **Recommendation: (a).** What the adapter writes is plain checks on verified XML, each with a Ruby
   original to copy. What (b) adds is mostly the code with the worst security record.

## Changelog

- 2026-12-26: initial RFC.
