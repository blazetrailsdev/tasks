---
rfc: "0000-omniauth-entra-id-gem-port"
title: "@blazetrails/omniauth-entra-id: port the Microsoft Entra ID sign-in strategy, with tenants, B2C, AD FS and certificates"
status: draft
created: 2026-12-26
updated: 2026-12-26
owner: "@deanmarano"
packages:
  - omniauth-entra-id
  - hashie
  - ruby-compat
clusters:
  - entra-groundwork
  - entra-strategy
related-rfcs:
  - "0413-omniauth-oauth2-gem-port"
  - "0376-omniauth-gem-port"
  - "0391-omniauth"
  - "0390-hashie"
  - "0268-jwt-full-parity"
---

<!-- Unnumbered until merge: copy this dir to `rfcs/0000-your-slug`, keep `rfc:`
     as 0000-your-slug and the H1 below number-free. `scripts/finalize-rfc.mjs`
     swaps 0000 for the assigned number at merge. Never use a `draft-` prefix —
     `draft` is a lifecycle status, not a dir prefix (see top-level README). -->

# RFC — Sign in with Microsoft: `omniauth-entra-id`

## Summary

Port `omniauth-entra-id` 3.1.1 (`OmniAuth::Strategies::EntraId`) to a new package,
`@blazetrails/omniauth-entra-id`. Entra ID is what Microsoft now calls Azure Active
Directory.

## Motivation

- **trails has no Microsoft sign-in**, which business apps are often asked for. RubyGems
  counted 2.2M downloads on 2026-12-26. The gem was renamed from
  `omniauth-azure-activedirectory-v2` at 3.0.0, so its count is young.
- **Tenants are easy to get wrong.** The user id has to include the tenant, and the issuer
  check depends on what kind of tenant is configured.

## Design

### 1. Source

| Item          | Value                                                         |
| ------------- | ------------------------------------------------------------- |
| Repository    | `pond/omniauth-entra-id`                                      |
| Commit        | `ba24e3d40f489a6eee158d91d604949d7e9e3847`                    |
| Licence       | MIT, in `LICENSE.txt`                                         |
| Library       | 251 lines, 167 of code. `strategies/entra_id.rb` is 240       |
| Specs         | 904 lines, 728 of code, 61 `it` blocks, some in shared groups |
| Published gem | Ships no specs, so the source comes from Git                  |
| Runtime deps  | `jwt >= 2.9.2`, `omniauth-oauth2 ~> 1.8`                      |

**Version 3.1.1 has no tag.** The newest is `v3.1.0`, which does not have 3.1.1's fix to
the issuer check for `consumers` tenants. The commit above is the merge that released
3.1.1, and its `lib/` is identical to the published gem's.

### 2. What it adds to the base strategy

Line numbers are in `lib/omniauth/strategies/entra_id.rb` at that commit.

- **Configuration (`:27-92`).** From options, or from a `tenant_provider` class that is
  built with the strategy, so an app can pick a tenant per request. It covers the tenant,
  the base URL for national clouds, B2C policies, AD FS, and `scope` and `prompt` from the
  request.
- **User id (`:94-122`).** `tid` followed by `oid`. `ignore_tid`, or a token without a
  `tid`, gives `oid` alone.
- **Claims (`:152-204`).** The ID token is decoded without a signature check, because it
  comes from the token endpoint over TLS. `aud`, `exp` and `nbf` are then checked with a
  60-second leeway, and `iss` against the tenant. `iss` is skipped for `common`, `adfs`
  and no tenant, where the issuer cannot be known in advance.
- **Access token claims (`:193-200`).** If the access token is also a JWT, its claims are
  merged over the ID token's.
- **Certificates (`:211-237`).** Instead of a secret, `certificate_path` names a PKCS #12
  file with no password. Its key signs a five-minute client assertion.

### 3. What trails is missing

- **`OpenSSL::PKCS12`.** ruby-compat's `OpenSSL` has no such class, and Node has no API
  that returns the key and certificate of a PKCS #12 file. Story:
  `ruby-compat-openssl-pkcs12`. Only certificate sign-in waits for it.
- **`Mash#respond_to?` for a predicate.** The gem asks `provider.respond_to?(:adfs?)`
  before it calls `adfs?` (`:76`), and does the same for `ignore_tid?` (`:65`). Checked on
  main: with `adfs: true`, `options.isAdfs` is `true` but
  `rbObjRespondTo(options, "isAdfs")` is `false`. AD FS would silently get the wrong
  endpoint. Story: `hashie-mash-respond-to-predicate-names`.

The gem calls `JWT::Claims.verify_payload!`, which trails has. `client` stays synchronous,
because `File.read` is synchronous in ruby-compat.

### 4. Package

The layout and naming rules are in the `omniauth-google-oauth2-gem-port` RFC, § Design 4.
There is no `unportedFiles` row.

### 5. Behaviour carried over as it is

Each of these is the gem's own and is not changed. The README lists them, because an app
can depend on them:

- The access token's claims win over the verified ID token's, `oid` and `tid` included.
- No nonce is sent or checked.
- A missing `exp` or `nbf` passes, because `JWT::Claims` checks only a claim that is there.
- For `organizations`, `iss` is compared with a URL ending in `organizations/v2.0`. A
  `TODO` at `:166` marks this as undecided.

## Non-goals

- **Microsoft Graph calls.** The gem reads the tokens only.
- **`omniauth-azure-activedirectory-v2`**, the gem's old name.
- **Checking the ID token's signature.** The gem does not.

## Alternatives considered

- **`@azure/msal-node`.** Not chosen: it replaces the whole flow, including state and
  token requests, which the base strategy already does.
- **`node-forge` for PKCS #12.** Not chosen: ruby-compat already has the ASN.1 reader,
  PBKDF2 and ciphers it needs, and `OpenSSL::PKCS12` is a Ruby class other ports can use.
- **PEM files instead of PKCS #12.** Not chosen: it would change the option an app sets.

## Rollout

| Phase | Story                                    | Scope                                                 | est-loc | deps                                                                       |
| ----: | ---------------------------------------- | ----------------------------------------------------- | ------: | -------------------------------------------------------------------------- |
|     1 | `hashie-mash-respond-to-predicate-names` | `Mash#respond_to?` answers for `isX`                  |      60 | —                                                                          |
|     1 | `ruby-compat-openssl-pkcs12`             | `OpenSSL::PKCS12`                                     |     800 | —                                                                          |
|     2 | `omniauth-entra-id-strategy`             | Package and configuration                             |     750 | `omniauth-provider-shared-setup`, `hashie-mash-respond-to-predicate-names` |
|     3 | `omniauth-entra-id-claims`               | `raw_info`, `uid`, `info`, `extra`, and sign-in tests |     500 | `omniauth-entra-id-strategy`                                               |
|     3 | `omniauth-entra-id-certificate`          | Sign-in with a certificate                            |     250 | `omniauth-entra-id-strategy`, `ruby-compat-openssl-pkcs12`                 |

Total: 2,360 lines. `omniauth-provider-shared-setup` is in the
`omniauth-google-oauth2-gem-port` RFC.

## Verification

- `parity:api` reports 100% of the gem's methods, and `parity:test` matches all of its
  examples.
- A sign-in passes against a local HTTP provider, with a secret and with a certificate.
- `openssl pkcs12` and `OpenSSL.PKCS12` read each other's files.

## Open questions

None. The gem's source settles each point above. § Design 5 lists the behaviour an
operator may want to know about before activating this RFC.

## Changelog

- 2026-12-26: initial RFC.
