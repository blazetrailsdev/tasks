---
rfc: "0000-devise-webauthn-gem-port"
title: "@blazetrails/webauthn and @blazetrails/devise-webauthn: port webauthn 3.5.2 over npm verification, and devise-webauthn 0.6.0"
status: draft
created: 2026-12-30
updated: 2026-12-30
owner: "@deanmarano"
packages:
  - webauthn
  - devise-webauthn
  - android-key-attestation
  - tpm-key-attestation
  - warden
  - ruby-compat
clusters:
  - webauthn-foundations
  - webauthn-core
  - webauthn-attestation
  - devise-webauthn-core
  - devise-webauthn-app
  - devise-webauthn-close
related-rfcs:
  - "0129-ruby-compat"
  - "0220-warden-gem-port"
  - "0273-devise-gem-port"
  - "0388-devise-passwordless-gem-port"
  - "0419-devise-two-factor-gem-port"
---

<!-- Unnumbered until merge: copy this dir to `rfcs/0000-your-slug`, keep `rfc:`
     as 0000-your-slug and the H1 below number-free. `scripts/finalize-rfc.mjs`
     swaps 0000 for the assigned number at merge. Never use a `draft-` prefix —
     `draft` is a lifecycle status, not a dir prefix (see top-level README). -->

# RFC — `@blazetrails/webauthn` and `@blazetrails/devise-webauthn`: passkeys and security keys for Devise

## Summary

Port [devise-webauthn](https://github.com/cedarcode/devise-webauthn) 0.6.0, which adds
passkey sign-in and security keys as a second factor to Devise, and the
[webauthn](https://github.com/cedarcode/webauthn-ruby) 3.5.2 gem it is built on.

`@simplewebauthn/server` can back the port, but **only through its helper functions**. Its
two main functions, `verifyRegistrationResponse` and `verifyAuthenticationResponse`, cannot
give the gem's behavior, and used as they are they would weaken it: with no trusted roots
set, they accept a certificate from an unknown CA, which the gem refuses. So the gem's own
checks are ported line by line, and npm does the CBOR decoding and the signature checks.

The work is 41 stories, about 20,910 estimated lines, about two thirds of them tests. Six
questions need the operator before the RFC can be active (see Open questions).

## Motivation

- **trails has no passkeys.** A search of `rfcs/` and `archive/` on 2026-12-30 for
  `webauthn`, `passkey` and `simplewebauthn` found one related line: RFC 0419 lists WebAuthn
  as out of scope. Trails at `eecb2b7e7b` has no package or vendored source for it.
- **`webauthn` is widely used:** 43.7M downloads on RubyGems. A Rails app that uses it cannot
  move to trails without its users registering their keys again.
- **devise-webauthn is young:** 20,548 downloads. Version 0.6.0 (2026-11-26) had
  breaking changes, so expect the pin to move.

## Evidence: what was run and what was only read

- **Run:** a probe of `@simplewebauthn/server` 14.2.1 on Node 26.13.0 with a throwaway
  authenticator; a probe of ruby-compat's `OpenSSL`; and a Playwright script that registered
  a credential with Chromium's virtual authenticator. Claims from these say **Checked**.
  None of the probe code is in any repo.
- **Read only:** both gems, the source of the three other npm packages, the gems' dependencies, and trails.
  **Neither gem's test suite was
  run**, because running them was not permitted when this RFC was written. The setup stories run them first.
- Example counts are `it` blocks counted in the source, not a test run's total.

Upstream paths below are relative to the gem at its pinned tag. Nothing is vendored yet.

## Design

### 1. Targets

| Gem                       | Version | SHA                                        | Licence    | Ported as                              |
| ------------------------- | ------- | ------------------------------------------ | ---------- | -------------------------------------- |
| `devise-webauthn`         | v0.6.0  | `aecb5ec57e14ba5c9e67c48015fbf52e0c6beb00` | MIT        | `@blazetrails/devise-webauthn`         |
| `webauthn`                | v3.5.2  | `8a2b1d8229d8d1243922ce8cebfd9604145d8df7` | MIT        | `@blazetrails/webauthn`                |
| `android_key_attestation` | v0.3.0  | `402b4019db8488e6924076da163560ec9ae359cb` | MIT        | `@blazetrails/android-key-attestation` |
| `tpm-key_attestation`     | v0.14.3 | `6820e5d5d35ccd5a58ec59b04f7133a7a4ba5c0f` | Apache-2.0 | `@blazetrails/tpm-key-attestation`     |
| `cose`                    | v1.4.0  | `7ce3a5087a57b6212de5b8cda45ba7810dbda324` | MIT        | internal to webauthn, over npm         |

`cose` is a second unit in webauthn's `parity.config.ts`, as `rails-dom-testing` is in
`packages/actionview`. Only its keys and signature algorithms are ported. The gems' other
dependencies get no port: `cbor` 0.6.2.2 (npm replaces it), `bindata`,
`openssl-signature_algorithm` 1.3.0, and `safety_net_attestation` 0.5.0 (Open question 3).

The first two were the latest releases on RubyGems on 2026-12-30. None of the gems is in Rails'
`Gemfile.lock`, so this RFC is the pins' authority. `NOTICE` carries each licence.

**Why this devise-webauthn.** The RubyGems name belongs to `cedarcode/devise-webauthn`, from
the authors of `webauthn`. `gingermusketeer/devise-webauthn` is an unrelated repository last
updated in 2021. `devise-passkeys` 0.3.0 has more downloads (63,208) but has had no release
since August 2023, and it does passkeys only, not a second factor.

| Upstream tree                            | Ruby lines | Examples |
| ---------------------------------------- | ---------: | -------: |
| webauthn `lib/`                          |      3,173 |      286 |
| devise-webauthn `lib/` and controllers   |      1,671 |      204 |
| devise-webauthn views and browser script |        245 |        — |

### 2. Which npm package

| Package                           | Weekly downloads | What it checks                                                                                   | Verdict                               |
| --------------------------------- | ---------------: | ------------------------------------------------------------------------------------------------ | ------------------------------------- |
| `@simplewebauthn/server` 14.2.1   |            18.4M | All seven attestation formats, inside one function                                               | **Chosen**, for its `./helpers` entry |
| `@oslojs/webauthn` 1.0.0          |             205k | Nothing: it parses. No signature check. Its parser covers all seven formats                      | Would leave the signature code to us  |
| `@passwordless-id/webauthn` 2.5.0 |              95k | ES256 and RS256 only (`server.js`, `getAlgoParams`). Never checks attestation                    | No PS256, a default in the gem        |
| `fido2-lib` 5.0.0                 |              55k | Six formats, not Android key. An unknown CA is only a warning (`attestations/packed.js:157-158`) | Same faults as § 3, and fewer users   |

The first was also run; the other three were read, not run. `@simplewebauthn/server` is MIT,
needs Node 22 (trails needs 26), and adds about 5.5 MB with its ASN.1 packages.

### 3. Why not the npm package's main functions

Both were called with a signed response built by the probe. All rows are **Checked** on the npm
side and **read** on the gem's side.

| Case                                                | webauthn gem                                                               | `@simplewebauthn/server`                                   |
| --------------------------------------------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------- |
| Packed certificate from an unknown CA, no roots set | Refused: an empty store verifies nothing (`base.rb:104-129`)               | **Accepted**, `verified: true`                             |
| Trusted roots                                       | Per relying party, from finder objects (`base.rb:131-150`)                 | One global list per format, read after an `await`          |
| Two relying parties at once with different roots    | Separate                                                                   | **The strict one accepted a certificate the other trusts** |
| Attestation certificate with no CN, O or C          | Accepted (`packed.rb:43-53`)                                               | Refused                                                    |
| Bad sign count **and** bad signature                | `SignatureVerificationError` (`authenticator_assertion_response.rb:56-57`) | Counter error: it checks the count first                   |
| User not present, with `silent_authentication`      | Accepted (`authenticator_response.rb:45`)                                  | Refused, or accepted only by a mode that also ignores UV   |
| `encoding: :base64`                                 | Works                                                                      | Refused: `id` must equal `rawId`                           |
| `crossOrigin` with a top origin, default settings   | Accepted; the check is off (`relying_party.rb:27`)                         | Refused                                                    |
| Error type                                          | 14 `VerificationError` subclasses                                          | Mostly plain `Error`; the cause is only in the message     |
| Certificate revocation                              | Not checked                                                                | Downloads the CRL named in the certificate (read)          |

So **a wrapper around these functions cannot give the gem's error classes, options and check
order.** Mapping messages to classes would break on any npm release, and the first and third
rows are security holes. The per-format verifiers are not exported, so they cannot be called
alone.

### 4. Where the line sits

| webauthn API                                                                               | Port                                                                      |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| `WebAuthn.configure`, `configuration`, `generate_user_id`, `Configuration`, `RelyingParty` | Ruby, line by line                                                        |
| `Encoder`, `Encoders`, `JSONSerializer`                                                    | Ruby, over ruby-compat's strict `Base64`                                  |
| `Credential`, `PublicKeyCredential` and its options, entities and two subclasses           | Ruby                                                                      |
| `AuthenticatorResponse#verify` and its two subclasses: order, error classes, `valid?`      | Ruby                                                                      |
| `ClientData`                                                                               | Ruby                                                                      |
| `AuthenticatorData`, `AttestedCredentialData` (BinData records)                            | Ruby's fields and methods over a `DataView`. BinData itself is not ported |
| `CBOR.decode`, `CBOR.encode`, `CBOR::Unpacker`                                             | **npm:** `@levischuck/tiny-cbor`, the codec `@simplewebauthn/server` uses |
| `PublicKey#verify`, `COSE::Algorithm#verify`                                               | **npm:** `verifySignature`, behind the gem's key checks                   |
| `COSE::Key`, `COSE::Key::Curve`, `COSE::Algorithm` lookups                                 | Ruby, only what webauthn and devise-webauthn call                         |
| `AttestationStatement::{Base, None, Packed, FidoU2f, Apple}`                               | Ruby; certificates and chains through ruby-compat's `OpenSSL.X509`        |
| `AttestationStatement::{AndroidKey, TPM}`                                                  | Ruby, over the two ported gems                                            |
| `AttestationStatement::AndroidSafetynet`                                                   | Not ported (Open question 3)                                              |
| `FakeClient`, `FakeAuthenticator`, `U2fMigrator`                                           | Ruby. Public: apps and devise-webauthn's tests use them                   |

**Chains stay offline and refuse by default.** ruby-compat's `X509.Store` was **Checked**: it
refuses a leaf with no roots, refuses it with the wrong root, and accepts it with the right one.

**Why not ruby-compat for signatures too?** It would keep the whole package synchronous. But its
elliptic-curve code is written in JS: one P-256 check took 34 ms on this machine (**Checked**) and
blocks the process meanwhile. npm uses WebCrypto.

**Ed25519 keys are missing.** ruby-compat's `PKey.read` throws a `TypeError` on one (**Checked**).
The gem converts them to `PKey` objects, its fake authenticator makes them, and devise-webauthn's
browser test helper uses nothing else. `ruby-compat-openssl-ed25519-pkey` adds them.

### 5. Where npm cannot match the gem, and what the port does

| Gap                                                                                                  | What the port does                                                                                     |
| ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `verifySignature` accepts ES256 on a P-384 key (**Checked**)                                         | Ports `compatible_key?` and the curve check, and runs them first                                       |
| It throws on a corrupt signature; the gem's assertion path returns false (**Checked**)               | `PublicKey#verify` returns `false` for that error, giving `SignatureVerificationError`                 |
| Packed attestation raises `OpenSSL::PKey::PKeyError` on a corrupt signature, and upstream tests that | `AttestationStatement::Base` raises `PKeyError` there                                                  |
| No ES256K (**Checked**)                                                                              | `ES256K` verifies through ruby-compat, which reads secp256k1 keys. It is not in the default algorithms |
| `isoCBOR.decodeFirst` ignores bytes after the first item (**Checked**); the gem raises               | Uses `tiny-cbor`'s `decodeCBOR`, which refuses them, and raises `CBOR::MalformedFormatError`           |
| tiny-cbor refuses half floats, indefinite lengths and duplicate map keys (**Checked**)               | Accepted as a difference: it only refuses more, and authenticators must send canonical CBOR            |
| It re-encodes the public key                                                                         | Stores the raw bytes, as the gem does, so the column matches Rails                                     |

`@simplewebauthn/server` and `@levischuck/tiny-cbor` are normal dependencies, not optional
peers: without them the package can do nothing.

### 6. What becomes async

`verifySignature` returns a promise. In JS a promise is truthy, so **a missed `await` here means
any signature is accepted.**

- **Async in webauthn:** `PublicKey#verify`; `verify_item`; `verify` and `valid?` on every
  response and credential class; every `AttestationStatement#valid?` and `valid_signature?`;
  `RelyingParty#verify_registration` and `#verify_authentication` (whose block may be async).
- **Sync:** configuration, options, `from_create`, `from_get`, and every reader (`id`,
  `public_key`, `sign_count`, `user_handle`). SHA-256 is synchronous in ruby-compat.
- **Async in devise-webauthn:** all of the challenge store, because `session.get` is async in
  trails (`packages/actionpack/lib/action-dispatch/request/session.ts:160`) and so is the cache
  (`packages/activesupport/lib/cache/store.ts:379,396`); both strategies; every controller
  action that verifies; `ensure_webauthn_id!`; `second_factor_enabled?`.

**Warden needs a fix first.** Both strategies ask the challenge store in `valid?`, so theirs
returns a promise. `packages/warden/lib/proxy.ts:304` calls `strategy.isValid()` without
awaiting it. The passkey strategy is a default one, so it would run on every sign-in, password
ones included. `warden-awaits-strategy-validity` changes that line.

These missed awaits would fail open. Each gets a test that fails when the await is removed:

1. `PublicKey#verify` inside `valid_signature?`, and `valid_signature?` inside `verify_item`
2. each `&&` step in an attestation statement's `valid?`
3. `response.verify` inside `PublicKeyCredential#verify`
4. `verify_passkeys` and `verify_credential`, which run just before `success!`
5. `passkey_from_params.verify` and `security_key_from_params.verify`, just before `create`

`parity:promises` must also count zero in both packages.

### 7. devise-webauthn on trails

Already there: `Devise.addModule` with one route per module
(`packages/devise/lib/devise.ts:416`), `Devise.includeHelpers` (`:482`), reopening `Mapper` for
routes (`packages/devise-passwordless/lib/passwordless/routing.ts`), responders with a callable
`location` (`packages/responders/lib/action-controller/responder.ts:121`), `flash` commits, and
generators. Three parts need care:

- **It replaces Devise's password strategy.** `lib/devise/strategies/database_authenticatable.rb`
  has the same path as Devise's own file and defines the class again, adding the step to the
  second factor. The port assigns the new class to `Devise.Strategies` and adds it to
  `Warden.Strategies` under the same name when the package loads, as devise-passwordless does
  for `addModule`. `devise-two-factor` extends Devise's class by import, so its strategy does
  not get the WebAuthn step. In Ruby it would. The README says not to list both.
- **Browser script.** The gem ships `app/assets/javascript/devise/webauthn.js`, two custom
  elements, 202 lines of plain JS with no dependencies. It ships unchanged as
  `@blazetrails/devise-webauthn/webauthn.js`, and the generator adds the import to the app's
  Vite entrypoint, as `turbo:install` does. importmap is out of scope in trails, so four
  generator examples do not port. `@simplewebauthn/browser` is not needed.
- **Parameter names.** The form field becomes `publicKeyCredential` (Open question 5). JSON keys
  inside the credential are WebAuthn's own and do not change.

### 8. Security

| Topic               | Upstream                                                                                                                                                                                                                                                | Port                                                                                                                                                                           |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Challenge           | 32 random bytes, compared in constant time                                                                                                                                                                                                              | Same                                                                                                                                                                           |
| **Single use**      | `:session` store deletes the key. In a **cookie** session, the default in Rails and trails (`finisher.ts:136`), that only changes the next cookie: someone who replays the old cookie and response gets the old challenge back. It never expires either | Same, stated in the README; `:cache` closes it (Open question 2)                                                                                                               |
| `:cache` store      | One use, 5 minutes. `delete` decides which of two requests wins                                                                                                                                                                                         | Same. By reading, trails' memory, file, Redis, Memcached and Solid Cache stores report whether they deleted. Two at once is tested. `NullStore` refuses everyone               |
| Origin              | Exact match against `allowed_origins`                                                                                                                                                                                                                   | Same. If a caller passes a String as `expected_origin`, Ruby and JS both test a **substring**; the port refuses a String there. Set or array, as `allowed_origins=` keeps both |
| RP ID               | SHA-256 of `rp_id`, or the host of the only origin. Two origins and no `rp_id` refuses                                                                                                                                                                  | Same                                                                                                                                                                           |
| Cross-origin frames | Not checked unless `verify_cross_origin`                                                                                                                                                                                                                | Same, in the README                                                                                                                                                            |
| Sign count          | Must rise unless both are 0. Most synced passkeys always send 0, so it does not stop their replay                                                                                                                                                       | Same. By reading, `sign_count` comes back as a number, not a bigint, in the 32-bit range                                                                                       |
| User verification   | Required for passkeys. Not for the second factor, where the password came first                                                                                                                                                                         | Same                                                                                                                                                                           |
| Malformed input     | Only `WebAuthn::Error` is rescued. A wrong `type`, bad base64 or bad CBOR raises something else, so by reading it is a 500, not a refused sign-in page                                                                                                  | Same; no user is signed in (Open question 6)                                                                                                                                   |
| Lockable            | Neither strategy calls `valid_for_authentication?`, so failed keys do not count towards a lock                                                                                                                                                          | Same. A locked user is still refused by Devise's activatable hook                                                                                                              |
| Two-factor token    | Encrypted, for one purpose, 5 minutes. A password change does not cancel it                                                                                                                                                                             | Same                                                                                                                                                                           |

**Ways in that skip the second factor.** Only password sign-in asks for it. A password reset does
not (`signInAfterResetPassword` is `true`, `packages/devise/lib/devise.ts:281`), nor do magic
links, omniauth or accepting an invitation. Upstream's README does not say so. Ours does.

**What upstream's tests leave out.** In devise-webauthn no test covers a sign count that did not
rise, a wrong origin or RP ID, a passkey sign-in without user verification, a wrong signature
from the right credential, a locked user, two requests at once, or a replayed cookie. The port adds them all.

### 9. Tests

- **webauthn: 278 of 286 examples.** The other 8 are SafetyNet's (5 of its own and 3 in
  `authenticator_attestation_response_spec.rb`). The shared examples in
  `authenticator_assertion_response_spec.rb` are 4 `it` blocks used 59 times.
- **devise-webauthn: 200 of 204.** The other 4 are for importmap.
- **The two attestation gems:** 16 and 47 examples, all ported.
- **cose: about 50 of 97**, those for its keys. The rest cover symmetric keys, encryption, MAC and
  signed messages, which are not ported.
- **Fake authenticator.** `WebAuthn::FakeClient` ships in the gem and is ported, so request tests
  work as upstream's do. `spec/support/seeds.rb` also has recorded responses for each attestation format.
- **An independent check.** A fake and a verifier from the same port can share a mistake. One test
  file feeds `FakeClient` responses to `@simplewebauthn/server`'s main functions, and the
  recorded responses to the port.
- **System tests** use Chromium's virtual authenticator through Playwright's CDP session in place
  of Selenium's. **Checked:** it registers a resident, user-verified credential, and that
  Chromium has `parseCreationOptionsFromJSON`. Chromium only.

## Non-goals

- **`safety_net_attestation`:** Open question 3.
- **The full `cose` gem** (encryption, MAC and signed messages): webauthn does not call it.
- **BinData and `openssl-signature_algorithm`:** implementation details of the gems.
- **FIDO metadata service (MDS):** the gem has only the finder hook, which is ported.
- **`spec/conformance`:** a server for FIDO's own test tool, not part of the suite.
- **Post-quantum keys:** npm supports them and the gem does not.

## Alternatives considered

- **Wrap npm's two main functions.** Rejected: § 3.
- **Use them only for the attestation step.** Rejected: the roots are global and are read after an
  `await`, so two relying parties can see each other's.
- **No npm at all.** Possible: ruby-compat's `OpenSSL` plus a small CBOR decoder, and everything
  stays synchronous. Not chosen, for the speed reason in § 4 and because the operator
  asked for npm. Open question 1 leaves it open.
- **One package.** Rejected: apps use `webauthn` without Devise.
- **Another npm package.** Rejected: § 2.
- **Port `devise-passkeys`.** Rejected: § 1.

## Rollout

The **smallest useful slice** is the 21 stories marked with a star, about 10,510 lines: a
user registers a passkey and signs in with it, in tests that use the fake authenticator. Real
browsers also need the 3 stories marked with a plus sign.

| Phase | Story                                            | Scope                                                                            | est-loc | Examples         |
| ----: | ------------------------------------------------ | -------------------------------------------------------------------------------- | ------: | ---------------- |
|     1 | `warden-awaits-strategy-validity` ★              | Await a strategy's validity check in Warden's proxy                              |      60 | —                |
|     1 | `ruby-compat-openssl-certificate-readers` ★      | ruby-compat: `OpenSSL.secure_compare` and the X509 and EC readers webauthn calls |     300 | —                |
|     1 | `webauthn-package-setup` ★                       | Scaffold `@blazetrails/webauthn`: pin, enrolment, errors and test helper         |     350 | —                |
|     1 | `ruby-compat-openssl-ed25519-pkey` ★             | ruby-compat: Ed25519 keys in `OpenSSL::PKey`                                     |     300 | —                |
|     2 | `port-android-key-attestation`                   | Port `android_key_attestation` 0.3.0                                             |     500 | 16               |
|     2 | `devise-webauthn-package-setup` ★                | Scaffold `@blazetrails/devise-webauthn`: pin, module registration and test app   |     500 | —                |
|     2 | `webauthn-cose-ec2-keys` ★                       | `COSE::Key`: base, curves and EC2 keys                                           |     650 | 25 of cose       |
|     2 | `webauthn-configuration-and-encoders` ★          | `Configuration`, `RelyingParty` settings and encoders                            |     550 | 35               |
|     2 | `port-tpm-key-attestation-structures`            | Port `tpm-key_attestation` 0.14.3: TPM structures                                |     500 | 2                |
|     3 | `devise-webauthn-models` ★                       | Model modules for passkeys and the second factor                                 |     350 | 15               |
|     3 | `webauthn-cose-okp-and-rsa-keys` ★               | `COSE::Key`: OKP and RSA keys                                                    |     600 | 25 of cose       |
|     3 | `webauthn-creation-options` ★                    | Registration options                                                             |     650 | 21               |
|     3 | `port-tpm-key-attestation-certificates`          | Port `tpm-key_attestation` 0.14.3: AIK certificates and vendor roots             |     400 | 11               |
|     4 | `devise-webauthn-password-strategy-and-token`    | Second step after the password, and `TwoFactorToken`                             |     450 | 6                |
|     4 | `webauthn-cbor-and-public-key` ★                 | CBOR, COSE algorithms and `PublicKey` over npm                                   |     600 | 13               |
|     4 | `webauthn-request-options` ★                     | Sign-in options                                                                  |     300 | 17               |
|     4 | `port-tpm-key-attestation-verification`          | Port `tpm-key_attestation` 0.14.3: verification                                  |     700 | 34               |
|     4 | `devise-webauthn-model-and-view-generators` +    | Migration, model, view and controller generators                                 |     450 | 14               |
|     5 | `webauthn-authenticator-and-client-data` ★       | `AuthenticatorData`, `AttestedCredentialData` and `ClientData`                   |     500 | 19               |
|     6 | `webauthn-fake-client` ★                         | `FakeAuthenticator` and `FakeClient`                                             |     650 | 3                |
|     7 | `devise-webauthn-challenge-stores` ★             | Challenge stores and the credential parameter                                    |     550 | 20               |
|     7 | `webauthn-attestation-response` ★                | Shared response checks and `AuthenticatorAttestationResponse` with `none`        |     700 | 12               |
|     8 | `webauthn-assertion-response` ★                  | `AuthenticatorAssertionResponse`                                                 |     700 | 4, used 59 times |
|     8 | `webauthn-packed-attestation`                    | `packed` attestation, and certificate chains per relying party                   |     600 | 21               |
|     8 | `webauthn-top-origin-checks`                     | Cross-origin frames: `verify_cross_origin` and `allowed_top_origins`             |     450 | 1, and 45 shared |
|     8 | `webauthn-credential-with-attestation` ★         | `Credential` and `PublicKeyCredentialWithAttestation`                            |     500 | 20               |
|     9 | `webauthn-fido-u2f-and-apple-attestation`        | `fido-u2f` and `apple` attestation, and `U2fMigrator`                            |     650 | 19               |
|     9 | `webauthn-android-key-attestation`               | `android-key` attestation                                                        |     400 | 14               |
|     9 | `webauthn-tpm-attestation`                       | `tpm` attestation                                                                |     650 | 27               |
|     9 | `devise-webauthn-passkey-registration` ★         | Passkey registration and removal                                                 |     600 | 24               |
|     9 | `webauthn-credential-with-assertion` ★           | `PublicKeyCredentialWithAssertion`                                               |     450 | 18               |
|    10 | `devise-webauthn-passkey-sign-in` ★              | Passkey sign-in: strategy, options endpoint and routes                           |     650 | 12               |
|    10 | `devise-webauthn-security-key-management`        | Security key registration, removal and upgrade to a passkey                      |     700 | 38               |
|    10 | `webauthn-relying-party-verification`            | `RelyingParty#verify_registration` and `#verify_authentication`                  |     550 | 14               |
|    11 | `devise-webauthn-second-factor-sign-in`          | Second-factor sign-in with a security key                                        |     700 | 26               |
|    11 | `devise-webauthn-views-helpers-and-javascript` + | Views, form helpers, locale and the browser script                               |     600 | 12               |
|    12 | `devise-webauthn-json-api-tests`                 | JSON API flows and sign-in without a session                                     |     350 | 11               |
|    12 | `devise-webauthn-security-regression-tests`      | Tests for the attacks upstream does not cover                                    |     450 | —                |
|    12 | `devise-webauthn-install-generators` +           | Install and JavaScript generators                                                |     400 | 10               |
|    13 | `devise-webauthn-system-tests`                   | Browser tests with Chromium's virtual authenticator                              |     500 | 12               |
|    14 | `devise-webauthn-parity-closeout-and-docs`       | Parity closeout, READMEs and an upgrade note from Rails                          |     400 | —                |

Total: 41 stories, about 20,910 lines. The webauthn rows add up to 258 examples. The other 20 are
the per-format cases in `authenticator_attestation_response_spec.rb:156-531`, and each goes with its
format's story.

- **Order.** Phases follow `deps`, and stories in one phase can run at the same time. The longest
  chain is 14 stories, about 7,750 lines, and goes through the COSE keys, the fake client and the
  response classes. Those come first.
- **Independent work.** The attestation stories do not hold up the Devise side: devise-webauthn never asks
  for attestation, so browsers normally send `none`. Until they land, their formats raise
  `FormatNotSupportedError`.
- **Estimates.** Each is set from the line counts of the Ruby files and specs it ports, plus the
  extra tests it names. No story is over the 700 ceiling. They are not measured against a trial port.
- **If it has to stop early.** The starred slice is usable by itself, and `webauthn` without attestation
  formats is usable without Devise. After the slice, the second factor is worth more than attestation.

## Verification

- `parity:api` at 100% for all four packages, apart from receipts for SafetyNet and importmap.
- `parity:test` at 278 of 286, 200 of 204, 16 of 16 and 47 of 47, with no other skips. The `cose`
  unit has every example for the keys it ports.
- `parity:promises` counts zero, and each await in § 6 has a test that fails without it.
- Every refusal in § 8 is tested on SQLite, PostgreSQL and MariaDB.
- A credential registered in a Rails app signs in on trails, with the same row.
- In an app made by `trails new` and the generators, Chromium registers a passkey and signs in.

## Open questions

Each must be answered before this RFC becomes active. The stories are written for the
recommended answer.

1. **Is npm only at the helper level acceptable (§ 4)?** The operator's direction was an
   npm-backed layer. This keeps npm for CBOR and signatures, and ports the rest. Recommendation:
   **yes**. Using npm's main functions would lose the gem's errors and accept untrusted
   certificates. The other choice is no npm and a synchronous package. _Affects
   every story in `webauthn-core`._
2. **Which challenge store should new apps get?** Upstream defaults to `:session`, which is not
   truly single use with cookie sessions. Recommendation: **keep `:session` as the default, and
   have the installer's initializer explain the risk and show `:cache`**. Making `:cache` the
   default is safer, but sign-in would fail in an app whose cache is a `NullStore`, or is local to
   one process when it runs several. _Affects `devise-webauthn-challenge-stores` and
   `devise-webauthn-install-generators`._
3. **Leave out Android SafetyNet?** Google scheduled its
   [shutdown](https://developer.android.com/training/safetynet/attestation) for January 2025, so
   devices should not be able to make new ones. Recommendation: **yes, leave it out**, at a cost
   of 8 examples. Porting it needs one more gem and about 450 lines. _A yes needs no story; a no adds one._
4. **Port the TPM and Android key formats?** They cost about 3,150 lines and matter only to apps that ask
   for attestation. Recommendation: **yes, last**. Without them such an app would refuse Windows
   Hello and Android keys that Rails accepts. _A no drops six stories, the ones with `tpm` or
   `android-key` in their names._
5. **`publicKeyCredential` or `public_key_credential` as the parameter?** Native apps send it, and
   `two_factor_token`, in JSON. Recommendation: **camelCase**, following the standing casing
   ruling and `otpAttempt` in devise-two-factor. A native app written for a Rails server then has
   to change both names. _Affects the two passkey stories, the two second-factor stories and
   `devise-webauthn-views-helpers-and-javascript`._
6. **Should malformed credentials be a refused sign-in instead of a 500?** Recommendation: **match
   upstream**, and report it there. No one gets in either way. _Affects `devise-webauthn-security-regression-tests`._

## Changelog

- 2026-12-30: initial RFC
