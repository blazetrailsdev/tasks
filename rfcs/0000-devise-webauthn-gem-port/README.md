---
rfc: "0000-devise-webauthn-gem-port"
title: "@blazetrails/webauthn and @blazetrails/devise-webauthn: port webauthn 3.5.2, cbor 0.6.2.2 and devise-webauthn 0.6.0"
status: draft
created: 2026-12-30
updated: 2026-12-30
owner: "@deanmarano"
packages:
  - webauthn
  - devise-webauthn
  - cbor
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

Port [devise-webauthn](https://github.com/cedarcode/devise-webauthn) 0.6.0, which adds passkey
sign-in and security keys as a second factor to Devise. Under it, port
[webauthn](https://github.com/cedarcode/webauthn-ruby) 3.5.2 as its own package, whole except for Android SafetyNet (see Non-goals), so
`devise-webauthn` depends on it just as the Ruby gem does, and other apps can use it alone. The
[cbor](https://github.com/cabo/cbor-ruby) gem it reads browser data with is ported too.

**No npm package is used at run time.** The first draft proposed `@simplewebauthn/server` for
signatures and `tiny-cbor` for CBOR. The operator turned down npm for CBOR in favor of porting the
gem. The signature helper is dropped too: it would replace about 200 lines, make every check
async, and need extra guards (§ 2). `webauthn` is therefore synchronous, with one exception (§ 5).

The work is 48 stories, about 24,610 estimated lines, more than half of them tests. Four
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
  authenticator; a probe of ruby-compat's `OpenSSL` and of MRI 3.3.11's; and a Playwright script that registered
  a credential with Chromium's virtual authenticator. Claims from these say **Checked**.
  None of the probe code is in any repo.
- **Read only:** both gems, their dependencies, the three other npm packages, and trails. **No gem's test
  suite was run.** Running webauthn's and devise-webauthn's was not permitted when this RFC was written,
  so their setup stories do it first.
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
| `cose`                    | v1.4.0  | `7ce3a5087a57b6212de5b8cda45ba7810dbda324` | MIT        | a unit inside webauthn                 |
| `cbor`                    | 0.6.2.2 | `ccb09ff16ff1b3d294c2b30a28b486db911a7821` | Apache-2.0 | `@blazetrails/cbor`                    |

`cose` is a second unit in webauthn's `parity.config.ts`, as `rails-dom-testing` is in
`packages/actionview`. Only its keys and signature algorithms are ported. `cbor` has no tags, so
its pin is the commit that set the version. It is a C extension forked from msgpack-ruby, and
`packages/msgpack` is the model for porting it.

Three dependencies get no package: `bindata`, `openssl-signature_algorithm` 1.3.0 (the few lines
webauthn needs are folded in), and `safety_net_attestation` 0.5.0 (see Non-goals).

The first two were the latest releases on RubyGems on 2026-12-30. None of the gems is in Rails'
`Gemfile.lock`, so this RFC is the pins' authority. `NOTICE` carries each licence.

**Why this devise-webauthn.** The RubyGems name belongs to `cedarcode/devise-webauthn`, from
the authors of `webauthn`. `gingermusketeer/devise-webauthn` is an unrelated repository last
updated in 2021. `devise-passkeys` 0.3.0 has more downloads (63,208) but has had no release
since August 2023, and it does passkeys only, not a second factor.

| Upstream tree                            | Lines | Examples |
| ---------------------------------------- | ----: | -------: |
| webauthn `lib/`                          | 3,173 |      286 |
| devise-webauthn `lib/` and controllers   | 1,671 |      204 |
| devise-webauthn views and browser script |   245 |        — |
| cbor, C code and specs                   | 7,185 |      170 |

### 2. Why no npm package

`@simplewebauthn/server` 14.2.1 is the leading npm package for this (18.4M downloads a week). Its
two main functions were run against responses built by a probe:

| Case                                                | webauthn gem (read)                                                        | `@simplewebauthn/server` (**Checked**)                                      |
| --------------------------------------------------- | -------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Packed certificate from an unknown CA, no roots set | Refused: an empty store verifies nothing (`base.rb:104-129`)               | **Accepted**, `verified: true`                                              |
| Two relying parties at once with different roots    | Separate finder objects (`base.rb:131-150`)                                | One global list: **the strict one accepted a certificate the other trusts** |
| Bad sign count **and** bad signature                | `SignatureVerificationError` (`authenticator_assertion_response.rb:56-57`) | Counter error: it checks the count first                                    |
| User not present, with `silent_authentication`      | Accepted (`authenticator_response.rb:45`)                                  | Refused, or accepted only by a mode that also ignores user verification     |
| `encoding: :base64`                                 | Works                                                                      | Refused: `id` must equal `rawId`                                            |
| `crossOrigin` with a top origin, default settings   | Accepted; the check is off (`relying_party.rb:27`)                         | Refused                                                                     |
| Error type                                          | 14 `VerificationError` subclasses                                          | Mostly plain `Error`, with the cause only in the message                    |

So those functions cannot back the port. That leaves its helpers, for signatures and CBOR:

- **They save little.** The gem's signature code is about 200 lines of Ruby, and its key checks have to be
  ported anyway.
- **They add risk.** The signature helper returns a promise, and a promise is truthy, so one missed
  `await` would accept any signature. It also accepts ES256 on a P-384 key (**Checked**), and has no ES256K.
- **They are not faster.** Node's own synchronous `crypto.verify` took 0.2 ms for P-256 (**Checked**).
- **They add about 5.5 MB** to every install.

The other candidates fit less well. They were read, not run: `@oslojs/webauthn` 1.0.0 only parses;
`@passwordless-id/webauthn` 2.5.0 has no PS256, a default in the gem, and never checks attestation;
`fido2-lib` 5.0.0 only warns about an unknown CA (`attestations/packed.js:157-158`).

`@simplewebauthn/server` stays as a **dev** dependency of `webauthn`, to cross-check results in tests (§ 8).

### 3. How each part of webauthn is ported

| webauthn API                                                                               | Port                                                                        |
| ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------- |
| `WebAuthn.configure`, `configuration`, `generate_user_id`, `Configuration`, `RelyingParty` | Line by line                                                                |
| `Encoder`, `Encoders`, `JSONSerializer`                                                    | Line by line, over ruby-compat's strict `Base64`                            |
| `Credential`, `PublicKeyCredential` and its options, entities and two subclasses           | Line by line                                                                |
| `AuthenticatorResponse#verify` and its two subclasses: order, error classes, `valid?`      | Line by line                                                                |
| `ClientData`, `AttestationObject`                                                          | Line by line                                                                |
| `AuthenticatorData`, `AttestedCredentialData` (BinData records)                            | The same fields and methods, over a `DataView`                              |
| `CBOR.decode`, `CBOR.encode`, `CBOR::Unpacker`                                             | `@blazetrails/cbor`                                                         |
| `PublicKey`, `COSE::Key`, `COSE::Key::Curve`, `COSE::Algorithm`                            | Line by line, over ruby-compat's `OpenSSL::PKey`                            |
| `AttestationStatement::{Base, None, Packed, FidoU2f, Apple}`                               | Line by line; certificates and chains through ruby-compat's `OpenSSL::X509` |
| `AttestationStatement::{AndroidKey, TPM}`                                                  | Line by line, over the two ported gems                                      |
| `AttestationStatement::AndroidSafetynet`                                                   | Unported. The format raises `FormatNotSupportedError`                       |
| `FakeClient`, `FakeAuthenticator`, `U2fMigrator`                                           | Line by line. Public: apps and devise-webauthn's tests use them             |

**Chains stay offline and refuse by default.** ruby-compat's `X509.Store` was **Checked**: it
refuses a leaf with no roots, refuses it with the wrong root, and accepts it with the right one.

### 4. What ruby-compat and cbor must provide

| Gap in trails today                                                                                                                                                      | Story                                              |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------- |
| No CBOR                                                                                                                                                                  | `cbor-package-setup-and-encoding`, `cbor-decoding` |
| Elliptic-curve checks are written in JS: 64 to 390 ms each on this machine, blocking the process (**Checked**)                                                           | `ruby-compat-openssl-native-verify`                |
| `PKey.read` throws a `TypeError` on an Ed25519 key (**Checked**). The gem's fake authenticator can make one, and devise-webauthn's browser test helper uses nothing else | `ruby-compat-openssl-ed25519-pkey`                 |
| No `OpenSSL.secure_compare`, `Certificate#find_extension`, `#subject_key_identifier`, `Extension#value_der` or `EC#check_key` (**Checked**)                              | `ruby-compat-openssl-certificate-readers`          |

**Malformed signatures.** In MRI, a malformed ECDSA signature raises `PKeyError`, while RSA, PSS and
Ed25519 return `false` (**Checked**). Upstream's packed specs expect that error. ruby-compat already
raises `ECError`, a `PKeyError`. Node returns `false`, so the native path must check the format first.

**Strict CBOR.** The gem refuses bytes after the first item (`unpacker_class.c:416-421`), claimed sizes
larger than the data, and deep nesting. All three guard against hostile input, and the gem's own specs cover
the last two.

### 5. What is async

- **webauthn is synchronous**, except `RelyingParty#verify_authentication`, whose block loads the stored
  credential. SHA-256, signatures and chains are all synchronous in ruby-compat.
- **devise-webauthn is not.** The challenge store is async because `session.get` is
  (`packages/actionpack/lib/action-dispatch/request/session.ts:160`), and so is the cache
  (`packages/activesupport/lib/cache/store.ts:379,396`). Both strategies, the controller actions that
  verify, `ensure_webauthn_id!` and `second_factor_enabled?` follow.

**Warden needs a fix first.** Both strategies ask the challenge store in `valid?`, so theirs
returns a promise. `packages/warden/lib/proxy.ts:304` calls `strategy.isValid()` without
awaiting it. The passkey strategy is a default one, so it would run on every sign-in, password
ones included. `warden-awaits-strategy-validity` changes that line.

These missed awaits would fail open. Each gets a test that fails when the await is removed:

1. the strategies' `verify_passkeys` and `verify_credential`, which verify and then save the count, just before
   `success!`
2. the controllers' verify-and-save step, just before the credential is created
3. the challenge store's `delete`, which decides who used a challenge

`parity:promises` must also count zero in every new package.

### 6. devise-webauthn on trails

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
- **Parameter names.** The form field becomes `publicKeyCredential` (Open question 3). JSON keys
  inside the credential are WebAuthn's own and do not change.

### 7. Security

| Topic               | Upstream                                                                                                                                                                                                                                                | Port                                                                                                                                                                           |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Challenge           | 32 random bytes, compared in constant time                                                                                                                                                                                                              | Same                                                                                                                                                                           |
| **Single use**      | `:session` store deletes the key. In a **cookie** session, the default in Rails and trails (`finisher.ts:136`), that only changes the next cookie: someone who replays the old cookie and response gets the old challenge back. It never expires either | Same, stated in the README; `:cache` closes it (Open question 1)                                                                                                               |
| `:cache` store      | One use, 5 minutes. `delete` decides which of two requests wins                                                                                                                                                                                         | Same. By reading, trails' memory, file, Redis, Memcached and Solid Cache stores report whether they deleted. Two at once is tested. `NullStore` refuses everyone               |
| Origin              | Exact match against `allowed_origins`                                                                                                                                                                                                                   | Same. If a caller passes a String as `expected_origin`, Ruby and JS both test a **substring**; the port refuses a String there. Set or array, as `allowed_origins=` keeps both |
| RP ID               | SHA-256 of `rp_id`, or the host of the only origin. Two origins and no `rp_id` refuses                                                                                                                                                                  | Same                                                                                                                                                                           |
| Cross-origin frames | Not checked unless `verify_cross_origin`                                                                                                                                                                                                                | Same, in the README                                                                                                                                                            |
| Sign count          | Must rise unless both are 0. Most synced passkeys always send 0, so it does not stop their replay                                                                                                                                                       | Same. By reading, `sign_count` comes back as a number, not a bigint, in the 32-bit range                                                                                       |
| User verification   | Required for passkeys. Not for the second factor, where the password came first                                                                                                                                                                         | Same                                                                                                                                                                           |
| Malformed input     | Only `WebAuthn::Error` is rescued. A wrong `type`, bad base64, bad CBOR or a malformed ECDSA signature raises something else, so by reading it is a 500, not a refused sign-in page                                                                     | Same; no user is signed in (Open question 4)                                                                                                                                   |
| Lockable            | Neither strategy calls `valid_for_authentication?`, so failed keys do not count towards a lock                                                                                                                                                          | Same. A locked user is still refused by Devise's activatable hook                                                                                                              |
| Two-factor token    | Encrypted, for one purpose, 5 minutes. A password change does not cancel it                                                                                                                                                                             | Same                                                                                                                                                                           |

**Ways in that skip the second factor.** Only password sign-in asks for it. A password reset does
not (`signInAfterResetPassword` is `true`, `packages/devise/lib/devise.ts:281`), nor do magic
links, omniauth or accepting an invitation. Upstream's README does not say so. Ours does.

**What upstream's tests leave out.** In devise-webauthn no test covers a sign count that did not
rise, a wrong origin or RP ID, a passkey sign-in without user verification, a wrong signature
from the right credential, a locked user, two requests at once, or a replayed cookie. The port adds them all.

### 8. Tests

- **webauthn: 278 of 286 examples.** The other 8 are SafetyNet's (5 of its own and 3 in
  `authenticator_attestation_response_spec.rb`). The shared examples in
  `authenticator_assertion_response_spec.rb` are 4 `it` blocks used 59 times.
- **devise-webauthn: 200 of 204.** The other 4 are for importmap.
- **The two attestation gems:** 16 and 47 examples, all ported.
- **cose: about 50 of 97**, those for its keys. The rest cover symmetric keys, encryption, MAC and
  signed messages, which are not ported.
- **Fake authenticator.** `WebAuthn::FakeClient` ships in the gem and is ported, so request tests
  work as upstream's do. `spec/support/seeds.rb` also has recorded responses for each attestation format.
- **cbor: all 170**, 85 of them on the format itself. The buffer and streaming ones (85) do not hold up
  webauthn.
- **An independent check.** A fake and a verifier from the same port can share a mistake. So one test file
  feeds `FakeClient` responses to `@simplewebauthn/server`, the recorded responses to the port, and a
  registration and sign-in made in Ruby to the port.
- **System tests** use Chromium's virtual authenticator through Playwright's CDP session in place
  of Selenium's. **Checked:** it registers a resident, user-verified credential, and that
  Chromium has `parseCreationOptionsFromJSON`. Chromium only.

## Non-goals

- **Android SafetyNet** (`attestation_statement/android_safetynet.rb` and the `safety_net_attestation`
  gem): unported, by the operator's decision. Google scheduled its
  [shutdown](https://developer.android.com/training/safetynet/attestation) for January 2025. The file
  is listed under `unportedFiles` in webauthn's `parity.config.ts`, and its 8 examples carry a permanent skip.
- **The full `cose` gem** (encryption, MAC and signed messages): webauthn does not call it.
- **BinData and `openssl-signature_algorithm`:** implementation details of the gems.
- **FIDO metadata service (MDS):** the gem has only the finder hook, which is ported.
- **`spec/conformance`:** a server for FIDO's own test tool, not part of the suite.
- **Post-quantum keys:** the gem does not support them.

## Alternatives considered

- **Wrap `@simplewebauthn/server`,** whole or for signatures only. Rejected: § 2.
- **`@levischuck/tiny-cbor` for CBOR.** Would save about 1,300 lines in the first slice. Rejected by the
  operator: `cbor` is a gem and gets a port.
- **Port only the CBOR that webauthn calls, inside webauthn.** Smaller, but a second, partial CBOR with no
  parity against the gem. The slice needs only two `cbor` stories either way.
- **One package.** Rejected: apps use `webauthn` without Devise.
- **Port `devise-passkeys`.** Rejected: § 1.

## Rollout

The **smallest useful slice** is the 26 stories marked with a star, about 12,910 lines: a
user registers a passkey and signs in with it, in tests that use the fake authenticator. Real
browsers also need the 3 stories marked with a plus sign.

| Phase | Story                                         | Scope                                                                            | est-loc | Examples         |
| ----: | --------------------------------------------- | -------------------------------------------------------------------------------- | ------: | ---------------- |
|     1 | `warden-awaits-strategy-validity` ★           | Await a strategy's validity check in Warden's proxy                              |      60 | —                |
|     1 | `ruby-compat-openssl-certificate-readers` ★   | ruby-compat: `OpenSSL.secure_compare` and the X509 and EC readers webauthn calls |     300 | —                |
|     1 | `webauthn-package-setup` ★                    | Scaffold `@blazetrails/webauthn`: pin, enrolment, errors and test helper         |     350 | —                |
|     1 | `ruby-compat-openssl-ed25519-pkey` ★          | ruby-compat: Ed25519 keys in `OpenSSL::PKey`                                     |     300 | —                |
|     1 | `cbor-package-setup-and-encoding` ★           | Port `cbor` 0.6.2.2: package setup and encoding                                  |     600 | part of 85       |
|     2 | `port-android-key-attestation`                | Port `android_key_attestation` 0.3.0                                             |     500 | 16               |
|     2 | `devise-webauthn-package-setup` ★             | Scaffold `@blazetrails/devise-webauthn`: pin, modules, routes and test app       |     650 | —                |
|     2 | `webauthn-configuration-and-encoders` ★       | `Configuration`, `RelyingParty` settings, encoders and `ClientData`              |     600 | 35               |
|     2 | `port-tpm-key-attestation-structures`         | Port `tpm-key_attestation` 0.14.3: TPM structures                                |     500 | 2                |
|     2 | `ruby-compat-openssl-native-verify` ★         | ruby-compat: signature checks through the platform's crypto                      |     350 | —                |
|     2 | `cbor-decoding` ★                             | Port `cbor` 0.6.2.2: decoding                                                    |     700 | rest of 85       |
|     2 | `cbor-buffer`                                 | Port `cbor` 0.6.2.2: `Buffer`                                                    |     700 | 27               |
|     3 | `devise-webauthn-models` ★                    | Model modules for passkeys and the second factor                                 |     350 | 15               |
|     3 | `webauthn-cose-ec2-keys` ★                    | `COSE::Key`: base, curves and EC2 keys                                           |     650 | 25 of cose       |
|     3 | `port-tpm-key-attestation-certificates`       | Port `tpm-key_attestation` 0.14.3: AIK certificates and vendor roots             |     400 | 11               |
|     3 | `cbor-buffer-io-and-streaming`                | Port `cbor` 0.6.2.2: IO and streaming                                            |     700 | 58               |
|     4 | `devise-webauthn-password-strategy-and-token` | Second step after the password, and `TwoFactorToken`                             |     450 | 6                |
|     4 | `webauthn-cose-okp-and-rsa-keys` ★            | `COSE::Key`: OKP and RSA keys                                                    |     600 | 25 of cose       |
|     4 | `port-tpm-key-attestation-verification`       | Port `tpm-key_attestation` 0.14.3: verification                                  |     700 | 34               |
|     4 | `devise-webauthn-views-and-helpers` ★         | Views, form helpers and locale                                                   |     450 | 12               |
|     5 | `devise-webauthn-model-and-view-generators` + | Migration, model, view and controller generators                                 |     450 | 14               |
|     5 | `webauthn-cose-algorithms-and-public-key` ★   | COSE algorithms and `PublicKey`                                                  |     600 | 13               |
|     5 | `devise-webauthn-browser-script` +            | The browser script, served by Vite                                               |     300 | —                |
|     6 | `webauthn-creation-options` ★                 | Registration options                                                             |     650 | 21               |
|     6 | `devise-webauthn-install-generators` +        | Install and JavaScript generators                                                |     400 | 10               |
|     6 | `webauthn-authenticator-data` ★               | `AuthenticatorData`, `AttestedCredentialData` and the fake that builds them      |     650 | 19               |
|     7 | `webauthn-request-options` ★                  | Sign-in options                                                                  |     300 | 17               |
|     7 | `webauthn-none-attestation` ★                 | `AttestationObject`, `AttestationStatement.from` and `none`                      |     300 | 4                |
|     7 | `webauthn-fake-client` ★                      | `FakeAuthenticator` and `FakeClient`                                             |     500 | 3                |
|     8 | `devise-webauthn-challenge-stores` ★          | Challenge stores and the credential parameter                                    |     550 | 20               |
|     8 | `webauthn-attestation-response` ★             | Shared response checks and `AuthenticatorAttestationResponse`                    |     700 | 8, and 26 shared |
|     9 | `webauthn-packed-attestation`                 | `packed` attestation, and certificate chains per relying party                   |     600 | 21               |
|     9 | `webauthn-assertion-response` ★               | `AuthenticatorAssertionResponse`                                                 |     500 | 4, used 28 times |
|     9 | `webauthn-credential-with-attestation` ★      | `Credential.from_create` and `PublicKeyCredentialWithAttestation`                |     450 | 17               |
|    10 | `webauthn-fido-u2f-and-apple-attestation`     | `fido-u2f` and `apple` attestation, and `U2fMigrator`                            |     650 | 20, and 2 shared |
|    10 | `webauthn-android-key-attestation`            | `android-key` attestation                                                        |     400 | 14               |
|    10 | `webauthn-tpm-attestation`                    | `tpm` attestation                                                                |     650 | 27               |
|    10 | `devise-webauthn-passkey-registration` ★      | Passkey registration and removal                                                 |     600 | 24               |
|    10 | `webauthn-top-origin-checks`                  | Cross-origin frames: `verify_cross_origin` and `allowed_top_origins`             |     650 | 60 shared        |
|    10 | `webauthn-credential-with-assertion` ★        | `Credential.from_get` and `PublicKeyCredentialWithAssertion`                     |     500 | 21               |
|    11 | `devise-webauthn-passkey-sign-in` ★           | Passkey sign-in: strategy and options endpoint                                   |     650 | 12               |
|    11 | `devise-webauthn-security-key-management`     | Security key registration, removal and upgrade to a passkey                      |     700 | 38               |
|    11 | `webauthn-relying-party-verification`         | `RelyingParty#verify_registration` and `#verify_authentication`                  |     550 | 14               |
|    12 | `devise-webauthn-second-factor-sign-in`       | Second-factor sign-in with a security key                                        |     700 | 26               |
|    13 | `devise-webauthn-system-tests`                | Browser tests with Chromium's virtual authenticator                              |     500 | 12               |
|    13 | `devise-webauthn-json-api-tests`              | JSON API flows and sign-in without a session                                     |     350 | 11               |
|    13 | `devise-webauthn-security-regression-tests`   | Tests for the attacks upstream does not cover                                    |     450 | —                |
|    14 | `devise-webauthn-parity-closeout-and-docs`    | Parity closeout, READMEs and an upgrade note from Rails                          |     400 | —                |

Total: 48 stories, about 24,610 lines. The webauthn rows add up to 258 examples. The other 20 are
the per-format cases in `authenticator_attestation_response_spec.rb:156-531`, and each goes with its
format's story. "Shared" counts uses of the specs' shared examples.

- **Order.** Phases follow `deps`, and stories in one phase can run at the same time. The longest
  chain is 14 stories, about 8,250 lines: CBOR, COSE keys, the fake client, the response classes, then
  Devise. Those come first.
- **Specs that cross stories.** Each story's examples pass with only its `deps` merged. So two spec files are
  split by line range (`authenticator_attestation_response_spec.rb` and
  `authenticator_assertion_response_spec.rb`), `credential_spec.rb` is split by method, and the Devise views,
  helpers, routes and URL helpers come before the controllers whose specs use them.
- **Independent work.** The attestation stories do not hold up the Devise side: devise-webauthn never asks
  for attestation, so browsers normally send `none`. Until they land, their formats raise
  `FormatNotSupportedError`. The last two `cbor` stories hold up only the closeout.
- **Estimates.** Each is set from the line counts of the files and specs it ports, plus the
  extra tests it names. No story is over the 700 ceiling. They are not measured against a trial port.
- **If it has to stop early.** The starred slice is usable by itself, and `webauthn` without attestation
  formats is usable without Devise. After the slice, the second factor is worth more than attestation.

## Verification

- `parity:api` at 100% for all five packages, apart from receipts for SafetyNet and importmap.
- `parity:test` at 278 of 286, 200 of 204, 16 of 16 and 47 of 47, with no other skips. The `cose`
  unit has every example for the keys it ports, and `cbor` has 170 of 170, less any permanent skip a story names.
- No new package has an npm runtime dependency.
- `parity:promises` counts zero, and each await in § 5 has a test that fails without it.
- Every refusal in § 7 is tested on SQLite, PostgreSQL and MariaDB.
- A credential registered in a Rails app signs in on trails, with the same row.
- In an app made by `trails new` and the generators, Chromium registers a passkey and signs in.

## Open questions

Each must be answered before this RFC becomes active. The stories are written for the
recommended answer.

1. **Which challenge store should new apps get?** Upstream defaults to `:session`, which is not
   truly single use with cookie sessions. Recommendation: **keep `:session` as the default, and
   have the installer's initializer explain the risk and show `:cache`**. Making `:cache` the
   default is safer, but sign-in would fail in an app whose cache is a `NullStore`, or is local to
   one process when it runs several. _Affects `devise-webauthn-challenge-stores` and
   `devise-webauthn-install-generators`._
2. **Port the TPM and Android key formats?** They cost about 3,150 lines and matter only to apps that ask
   for attestation. Recommendation: **yes, last**. Without them such an app would refuse Windows
   Hello and Android keys that Rails accepts. _A no drops six stories, the ones with `tpm` or
   `android-key` in their names._
3. **`publicKeyCredential` or `public_key_credential` as the parameter?** Native apps send it, and
   `two_factor_token`, in JSON. Recommendation: **camelCase**, following the standing casing
   ruling and `otpAttempt` in devise-two-factor. A native app written for a Rails server then has
   to change both names. _Affects the two passkey stories, the two second-factor stories and
   `devise-webauthn-views-and-helpers`._
4. **Should malformed credentials be a refused sign-in instead of a 500?** Recommendation: **match
   upstream**, and report it there; `devise-webauthn-security-regression-tests` drafts the issue. No one gets in either way. _Affects `devise-webauthn-security-regression-tests`._

## Changelog

- 2026-12-30: initial RFC
- 2026-12-30: `cbor` is ported instead of using an npm package, by the operator's decision, and signatures go
  through ruby-compat, so `webauthn` is synchronous
- 2026-12-30: the operator decided that Android SafetyNet stays unported
