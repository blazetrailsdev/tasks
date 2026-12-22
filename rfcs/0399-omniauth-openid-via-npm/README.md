---
rfc: "0399-omniauth-openid-via-npm"
title: "@blazetrails/omniauth-openid: port omniauth-openid and rack-openid over the npm openid package, which stands in for ruby-openid"
status: closed
created: 2026-12-20
updated: 2026-12-22
owner: "@deanmarano"
packages:
  - omniauth-openid
clusters:
  - oid-setup
  - oid-rack
  - oid-strategy
related-rfcs:
  - "0376-omniauth-gem-port"
  - "0391-omniauth"
  - "0273-devise-gem-port"
---

# RFC 0399 — OmniAuth OpenID strategy, backed by npm `openid`

## Summary

Port `omniauth-openid` 2.0.2 (`OmniAuth::Strategies::OpenID`) and
`rack-openid` 1.4.2 (`Rack::OpenID`, `Rack::OpenID::SimpleAuth`) to a new
published package, `@blazetrails/omniauth-openid`. Use the npm
[`openid`](https://www.npmjs.com/package/openid) package (2.0.19, MIT,
`havard/node-openid`) in place of a port of `ruby-openid` 2.9.2.

There is one `parity.config.ts` with three `sources`. Every file of
omniauth-openid and rack-openid goes through `parity:api` and `parity:test`.
Every file of ruby-openid is a `PERMANENT` `unportedFiles` row that names the
npm export covering it. The npm package does the OpenID 2.0 protocol work
(discovery, associations, signature checks, and the SReg, AX, PAPE, OAuth and
UI extensions). The ported code is only the Rack and OmniAuth glue around it.

## Motivation

- **Devise is blocked on it.** `devise-test-app-initializer-omniauth-providers`
  (RFC 0273) depended on RFC 0391's combined
  `omniauth-facebook-and-openid-strategies`. This RFC splits it, and the story
  now depends on `omniauth-facebook-strategy` and `omniauth-openid-strategy`.
  `devise-unskip-non-permanent-skips` (RFC 0396) waits on it
  through its `deps` edge to `devise-test-app-initializer-omniauth-providers`.
  It needs no edge of its own, because the routes test it un-skips needs the
  `:facebook` provider, which comes from `omniauth-facebook-strategy`.
  devise's test app runs `require "omniauth-openid"` and
  `config.omniauth :openid, …`
  (`vendor/devise/v5.0.4/test/rails_app/config/initializers/devise.rb:4,177-178`).
  `Devise::OmniAuth::Config#strategy_class` raises `StrategyNotFound` at boot
  without the strategy. `packages/omniauth/lib/strategies/` holds only
  `developer.ts`.
- **ruby-openid is large and the work is already done in npm.** ruby-openid has
  about 70 library files and 34 test files: consumer, OP server, Yadis, XRI,
  Diffie-Hellman, HMAC, file and memcache stores, and five extensions. A
  maintained npm package already implements the relying-party side
  (`openid@2.0.19`, published 2026-11-07, deps `axios` and `qs`, types in
  `@types/openid@2.0.5`). A line-for-line port would cost thousands of lines
  for a protocol whose large providers stopped supporting it years ago. The
  strategy matters here for devise parity, not for new sign-ins.
- **The OmniAuth side is small.** `lib/omniauth/strategies/open_id.rb` is 149
  lines. `lib/rack/openid.rb` is 309 lines and `simple_auth.rb` is about 80.

## Design

### 1. Sources and vendoring

The `.gem` files ship no tests, so each gem is vendored from its GitHub tag:

| Source            | Tag      | Repo                       | Library                                                                              | Tests                                                                                                  |
| ----------------- | -------- | -------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| `omniauth-openid` | `v2.0.2` | `omniauth/omniauth-openid` | `omniauth-openid.rb`, `omniauth/openid/version.rb`, `omniauth/strategies/open_id.rb` | `spec/omniauth/strategies/open_id_spec.rb`: 7 examples, of which 3 run and 4 are `pending` or bodiless |
| `rack-openid`     | `v1.4.2` | `grosser/rack-openid`      | `rack/openid.rb`, `rack/openid/simple_auth.rb`, `rack/openid/version.rb`             | `test/test_rack_openid.rb` (1), `test/test_integration.rb` (23), `test/helper.rb`                      |
| `ruby-openid`     | `v2.9.2` | `openid/ruby-openid`       | `lib/openid/**`, `lib/hmac/**`, `openid.rb`, `ruby-openid.rb`                        | `test/**` (34 files)                                                                                   |

`version_gem`, omniauth-openid's fourth runtime dependency, only supplies the
`Version` module mixin. It is inlined into `version.ts`, as other packages do,
and is not vendored.

### 2. Package and parity config

`packages/omniauth-openid`, published as `@blazetrails/omniauth-openid`. It
depends on `@blazetrails/omniauth`, `@blazetrails/rack`, `openid` and
`@types/openid`, the last as a dev dependency. Its layout follows the Ruby
lib roots: `lib/omniauth/strategies/open-id.ts`, `lib/rack/openid.ts`,
`lib/rack/openid/simple-auth.ts` and the two `version.ts` files.

```ts
export default {
  sources: [
    { name: "omniauth-openid", version: "v2.0.2" },
    { name: "rack-openid", version: "v1.4.2" },
    { name: "ruby-openid", version: "v2.9.2" },
  ],
  units: [
    {
      name: "omniauth-openid",
      tsRoot: "packages/omniauth-openid/lib",
      testRoot: "packages/omniauth-openid/test/",
      privates: true,
    },
  ],
  unportedFiles: [
    /* ruby-openid only — § 3 */
  ],
} satisfies PackageParityConfig;
```

The default is that everything is enabled. `compareApi` and `compareTests`
are on for omniauth-openid and rack-openid with no `unportedFiles` rows. If a
`SkipGroup` or arity override proves unavoidable, it is scoped to a file and
gives its reason in that story.

### 3. ruby-openid: unported, covered by npm `openid`

Each row is `PERMANENT` and cites the npm surface that replaces the file.
The rows are grouped by pattern, with one reason each:

| Pattern (ruby-openid)                                                                                                   | npm `openid` replacement                                                          |
| ----------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `consumer.rb`, `consumer/**`                                                                                            | `RelyingParty#authenticate`, `RelyingParty#verifyAssertion`, `discover`           |
| `yadis/**`, `consumer/html_parse.rb`                                                                                    | `discover` (Yadis, XRDS and HTML-link discovery inside the package)               |
| `association.rb`, `dh.rb`, `cryptutil.rb`, `kvform.rb`, `kvpost.rb`, `message.rb`, `hmac/**`                            | `associate` and the package's internal DH, HMAC and key-value form                |
| `extensions/{sreg,ax,pape,oauth,ui}.rb`, `extension.rb`                                                                 | `SimpleRegistration`, `AttributeExchange`, `PAPE`, `OAuthHybrid`, `UserInterface` |
| `store/{interface,memory,nonce}.rb`                                                                                     | `saveAssociation` / `loadAssociation` and the discovered-information hooks (§ 4)  |
| `trustroot.rb`, `urinorm.rb`, `util.rb`, `fetchers.rb`, `protocolerror.rb`, `version.rb`, `openid.rb`, `ruby-openid.rb` | Realm handling, URL normalization and the HTTP fetch (`axios`) inside the package |
| `test/**`                                                                                                               | Covered by the npm package's own test suite                                       |

Three rows have a different reason, because npm `openid` does not cover them:

- `server.rb`: the OpenID Provider side. trails is relying-party only, and npm
  `openid` has no provider. Reason: "OP side, out of scope".
- `store/filesystem.rb` and `store/memcache.rb`: these backends are replaced
  by the store adapter in § 4. Users who want persistent associations
  implement the adapter.
- `examples/**`: the Rails sample apps, which are not library code.

`parity:api` then reports omniauth-openid and rack-openid at 100% and
ruby-openid as fully unported with reasons.

### 4. rack-openid over npm `openid`

`Rack::OpenID` is ported method for method (`build_header`, `parse_header`,
`call`, `sanitize_params!`, `begin_authentication`, `complete_authentication`,
`realm`, `request_url`, `open_id_redirect_url`, `add_*_fields`,
`timeout_protection_from_identity_server`). Only the code inside them that
calls ruby-openid changes:

- `::OpenID::Consumer.new(session, store).begin(identifier)` becomes
  `new RelyingParty(returnTo, realm, stateless, strict, extensions).authenticate(identifier, immediate)`.
  The extension list is built by `add_simple_registration_fields`,
  `add_attribute_exchange_fields`, `add_oauth_fields` and `add_pape_fields`,
  which now build npm extension objects instead of `oidreq.add_extension`.
- `consumer.complete(params, url)` becomes `verifyAssertion(req)`. Its result
  is wrapped in small response classes (`SuccessResponse`, `FailureResponse`,
  `CancelResponse`, `SetupNeededResponse`) that keep the
  `OpenID::Consumer::Response` shape the strategy reads: `status`,
  `display_identifier`, `identity_url` and the signed message. `TimeoutResponse`
  and `MissingResponse` are ported as written. These wrappers sit in
  `lib/rack/openid.ts` as private helpers and are not exposed as a ruby-openid
  surface.
- `::OpenID::SReg::Response.from_success_response` and
  `::OpenID::AX::FetchResponse.from_success_response`, which the strategy
  calls, are thin readers over the npm assertion result. They are tagged as
  adapters and are not parity rows of ruby-openid.
- **Store.** npm `openid` keeps associations through module-level hooks
  (`openid.saveAssociation`, `loadAssociation` and the discovered-information
  pair), not a per-instance store object. `Rack::OpenID.new(app, store)` keeps
  its signature. The store is an object with
  `saveAssociation`/`loadAssociation`/`removeAssociation` and defaults to an
  in-memory map (the replacement for `OpenID::Store::Memory`). The middleware
  installs it on the module hooks for the length of each call, so the
  strategy's `store` option behaves as in Ruby. See open question 2.
- **Timeouts.** `Timeout::Error` rescue becomes an `axios` timeout or abort
  mapped to `TimeoutResponse`.

### 5. OmniAuth::Strategies::OpenID

Ported as written on top of `@blazetrails/omniauth`'s `Strategy`: `AX`,
the options, `dummy_app`, `identifier`, `request_phase`, `start`,
`get_identifier`, `uid`, `info`, `extra`, `callback_phase`, `openid_response`,
`sreg_user_info`, `ax_user_info`, and the two `add_camelization` calls at load.
`extra.response` holds the wrapped response from § 4.

### 6. Tests

- `open_id_spec.rb`: the 3 live examples are ported. The 4 bodiless or
  `pending` examples are ported as `it.todo` or `it.skip` with the Ruby
  reason, so `parity:test` counts them the same way it counts the Ruby side.
- `test_rack_openid.rb` (1) is ported directly.
- `test_integration.rb` (23) runs against `rots`, a Ruby OpenID provider built
  on ruby-openid's `server.rb`. No npm provider exists, so the port adds a
  minimal TS test provider, `test/support/rots.ts`. It implements the
  `checkid_setup`, `associate` and `check_authentication` modes and the
  `?openid.success=true` identity convention the tests rely on. It also plugs
  into npm `openid`'s HTTP fetch the same way `OpenID.fetcher = MockFetcher`
  does in Ruby. See open question 1.

## Non-goals

- **Porting ruby-openid.** npm `openid` replaces it (§ 3). That decision is
  the point of this RFC.
- **An OpenID Provider (`server.rb`).** trails is relying-party only. The test
  provider in § 6 lives only in the tests.
- **OpenID Connect.** That is OAuth2-based and belongs with `omniauth-oauth2`
  and its strategies, not here.
- **omniauth-facebook.** It stays in RFC 0391 as
  `omniauth-facebook-strategy`, split from the old combined story. It needs
  `omniauth-oauth2` and `oauth2`, which are separate work.
- **The filesystem and memcache stores.** They are replaced by the store
  adapter contract (§ 4).

## Alternatives considered

- **Port ruby-openid in full.** Rejected. It would mean about 70 files plus
  DH, HMAC, Yadis and XRI parsing for a deprecated protocol, and the npm
  package already does this.
- **Mark rack-openid unported too and call npm `openid` from the strategy.**
  Rejected by the operator on 2026-12-20. About half of rack-openid is Rack
  glue that npm `openid` lacks: the `WWW-Authenticate` handshake, query
  sanitizing and `rack.openid.response`. Porting it keeps that half under
  parity and keeps the strategy's `dummy_app` and `start` flow as written.
- **Three packages (`rack-openid`, `ruby-openid` stub, `omniauth-openid`).**
  Rejected by the operator on 2026-12-20. One package with three sources
  keeps the ruby-openid rows next to the code that replaces them and avoids
  an empty package.
- **Vendor the `.gem` contents only.** Rejected. The gems ship no tests, so
  `parity:test` would see nothing.

## Rollout

| Phase | Story                            | Scope                                                                                               | est-loc | deps                                                |
| ----: | -------------------------------- | --------------------------------------------------------------------------------------------------- | ------: | --------------------------------------------------- |
|     1 | `omniauth-openid-vendor-sources` | Vendor the three gems from their GitHub tags (§ 1)                                                  |      60 | —                                                   |
|     2 | `omniauth-openid-package-setup`  | Package, enrollment, `parity.config.ts`, ruby-openid `unportedFiles` rows (§ 3), both `version.rb`s |     300 | `omniauth-openid-vendor-sources`                    |
|     3 | `rack-openid-middleware`         | `rack/openid.rb` over npm `openid`, response wrappers, store adapter (§ 4); `test_rack_openid.rb`   |     550 | `omniauth-openid-package-setup`                     |
|     3 | `rack-openid-simple-auth`        | `rack/openid/simple_auth.rb`                                                                        |     150 | `rack-openid-middleware`                            |
|     4 | `rack-openid-integration-tests`  | TS test provider (§ 6) and the 23 `test_integration.rb` examples                                    |     650 | `rack-openid-middleware`, `rack-openid-simple-auth` |
|     4 | `omniauth-openid-strategy`       | `open_id.rb`, `omniauth-openid.rb`, `open_id_spec.rb`; README; unblock devise                       |     400 | `rack-openid-middleware`                            |

The devise blocker `devise-test-app-initializer-omniauth-providers` depends
on `omniauth-openid-strategy` and on `omniauth-facebook-strategy`.

## Verification

- `parity:api`: 100% of omniauth-openid's and rack-openid's methods. Every
  ruby-openid file is covered by an `unportedFiles` row, and
  `parity:api:extra` reports no untagged extras.
- `parity:test`: all 3 live `open_id_spec.rb` examples, the 4 pending ones
  matched as pending, and the 24 rack-openid examples (1 + 23) pass.
- `OmniAuth::Strategies::OpenID` resolves through
  `Devise::OmniAuth::Config#strategy_class` for both `:openid` and
  `:openid, name: "google"`, and `devise-test-app-initializer-omniauth-providers`
  is no longer blocked on the OpenID half.

## Open questions

1. **Test provider for `test_integration.rb`.** Resolved 2026-12-20: (a).
   `rack-openid-integration-tests` takes it. Options were: (a) a minimal TS
   provider in `test/support/rots.ts`, which is the recommendation; (b) mark
   the 23 examples unported as "needs an OpenID provider, which has no npm
   equivalent"; (c) run them against a mocked `verifyAssertion`. (a) keeps
   the examples real, and its cost is in `rack-openid-integration-tests`.
2. **Module-level store hooks.** Resolved 2026-12-21: (a), scoped by async
   context. `lib/rack/openid.ts` replaces npm `openid`'s association hooks
   once, at load, with hooks that read the calling `Rack::OpenID`'s store from
   a ruby-compat `AsyncContext`; `begin` and `complete` run their npm call
   inside `run(store, …)`. No global is swapped per call, so two instances that
   interleave across an `await` each keep their associations in their own
   store, and a call outside any instance falls through to npm's own in-memory
   hooks. `rack-openid-middleware` tests the interleaving case.
   npm `openid`'s association hooks are global.
   Swapping them per call (§ 4) is safe only if two strategies with different
   stores never interleave across an `await`. Options: (a) swap per call and
   document it, which is the recommendation; (b) one process-wide store, with
   the `store` option accepted but ignored after the first use; (c) send an
   upstream PR for per-`RelyingParty` stores. Deferred to
   `rack-openid-middleware`, whose acceptance criteria record the choice and
   test the interleaving case.

## Changelog

- 2026-12-20: initial RFC. Operator rulings: port rack-openid over npm
  `openid`; one package with three sources; vendor from GitHub tags; split
  0391's `omniauth-facebook-and-openid-strategies` into a Facebook story
  (0391) and this RFC.
- 2026-12-20: review fixes. Q1 resolved as (a). Q2 gets acceptance criteria.
  Back-pointer added in 0376. Facebook story marked as parked.
- 2026-12-21: Q2 resolved as (a), with the store carried in an async context
  rather than swapped on the module (`rack-openid-middleware`).
