---
rfc: "0376-omniauth-gem-port"
title: "@blazetrails/omniauth: port the OmniAuth core gem, the part of Hashie its Mash needs, and omniauth-rails_csrf_protection"
status: active
created: 2026-12-11
updated: 2026-12-17
owner: "@deanmarano"
packages:
  - hashie
  - omniauth
  - rack-protection
  - trailties
  - omniauth-rails-csrf-protection
  - actionpack
clusters:
  - oa-hashie
  - oa-core
  - oa-specs
  - oa-app
related-rfcs:
  - "0220-warden-gem-port"
  - "0273-devise-gem-port"
---

# RFC 0376 — Port the OmniAuth core gem, `Hashie::Mash` and omniauth-rails_csrf_protection

## Summary

Port the `omniauth` gem (2.4.2) to a new published package,
`@blazetrails/omniauth`, and the part of the `hashie` gem (5.2.0) that
`Hashie::Mash` needs to `@blazetrails/hashie`. OmniAuth is the Rack framework
for signing in through another provider. It uses hashie only as
`Hashie::Mash`, the base class of `AuthHash`, `AuthHash::InfoHash` and
`Strategy::Options`, so the rest of hashie stays out of scope.

It also ports `omniauth-rails_csrf_protection` 2.0.1 to
`@blazetrails/omniauth-rails-csrf-protection`, the Rails-side gem that makes
OmniAuth's request phase check Rails' own CSRF token (§ 8).

The stories are filed under `stories/`, one per [Rollout](#rollout) row.
omniauth and hashie were vendored by trails#11370, and
`omniauth-rails_csrf_protection` by trails#11527.

## Motivation

- **Devise's `omniauthable` is blocked on it.** RFC 0273's `devise-omniauth`
  is `blocked` with "waiting on an omniauth gem port", and
  `devise-test-app-initializer-omniauth-providers` depends on that story. The
  ported Devise already calls it: `TopLevel.OmniAuth!.config` is read in
  `packages/devise/lib/trails/routes.ts:379` and `:450`, with nothing to
  answer it.
- **Its prerequisites are met.** omniauth's runtime dependencies are `rack`,
  `rack-protection`, `logger` and `hashie`
  (`vendor/omniauth/v2.4.2/omniauth.gemspec:8-11`). All but hashie are ported.
- **No prior art.** No RFC or story owns an omniauth or hashie port. The only
  mentions are RFC 0273's deferral and RFC 0220's non-goal. Neither
  `packages/omniauth` nor `packages/hashie` exists.

## Design

### 1. Pins and measurements

omniauth is pinned at its newest release as of 2026-12-11, and hashie at its
last 5.x. Neither gem is in Rails' `Gemfile.lock`, so this RFC is the pins' authority, as
RFC 0220 is warden's.

| Gem      | Tag      | Commit                                     | Dependency it satisfies               |
| -------- | -------- | ------------------------------------------ | ------------------------------------- |
| omniauth | `v2.4.2` | `2045f32693592360488c833b1505658dceddcd03` | devise's `gem "omniauth", ">= 1.0.0"` |
| hashie   | `v5.2.0` | `dc2e9d8d05aad81ed8cee484b1701003ddbe4d53` | omniauth's `hashie >= 3.5.2`          |

Line counts are `wc -l` at the tags. Example counts are from running the suites
on ruby 3.3.11, not from grepping for `it`.

| Scope                  | Lib files | Lib lines | Spec lines | Examples |
| ---------------------- | --------: | --------: | ---------: | -------: |
| omniauth, whole gem    |        20 |     1,716 |      4,978 |      579 |
| hashie, `Mash` closure |         9 |     1,130 |      1,674 |      206 |
| hashie, `version.rb`   |         1 |         5 |         24 |        2 |
| **Total**              |    **30** | **2,851** |  **6,676** |  **787** |

The `hashie` rows' spec lines are `mash`, `hash`, `array`, `utils` and
`stringify_keys`, then `hashie_spec.rb` and `version_spec.rb`. Much of each
`lib` file is YARD comment.

**The pins are compatible with our Devise.** devise 5.0.4 declares only
`omniauth >= 1.0.0`, and its lockfile resolves omniauth 2.1.4 and hashie 5.1.0.
Its full suite was run with omniauth 2.4.2 and hashie 5.2.0: 878 runs, 0
failures. omniauth's own suite also passes on hashie 5.2.0 (579 examples).

**Why not hashie 6.0.0.** Both suites pass on it too, but the strategies Devise's
Gemfile uses do not resolve cleanly with it. omniauth-oauth2 needs oauth2, which
needs `snaky_hash`, and `snaky_hash`'s newest release (2.0.9) requires `hashie < 6`.
With hashie 6, Bundler moves oauth2 and `snaky_hash` back to older releases. The
bump to 6.x waits for that cap to lift; its changes to `Mash` are small (nested
custom `Hash` classes keep their identity, and private helpers gain a `_`).

### 2. What `Hashie::Mash` needs

The closure was checked by loading it, not by scanning `require` lines.
`require "hashie/mash"`, which is what `key_store.rb` does, loads exactly nine
files, and converting, merging, inspecting, digging and logging load no others:

| Ruby file (`lib/hashie/`)            | Lines | Role                                                       |
| ------------------------------------ | ----: | ---------------------------------------------------------- |
| `mash.rb`                            |   650 | `Mash`                                                     |
| `hash.rb`                            |    78 | `Hashie::Hash`, `Mash`'s superclass (`to_hash`, `to_json`) |
| `array.rb`                           |    24 | `Hashie::Array`, what `convert_value` builds               |
| `utils.rb`                           |    55 | `method_information`, for the conflict warning             |
| `logger.rb`                          |    35 | `Hashie.logger`                                            |
| `extensions/key_conflict_warning.rb` |    90 | `disable_warnings`                                         |
| `extensions/stringify_keys.rb`       |   126 | `stringify_keys`                                           |
| `extensions/pretty_inspect.rb`       |    33 | `inspect`                                                  |
| `extensions/array/pretty_inspect.rb` |    39 | `inspect`                                                  |

Two `Mash` methods reach past those nine, through autoloads that only
`lib/hashie.rb` declares:

- **`Mash.load`** (`mash.rb:92-101`) defaults to
  `Extensions::Parsers::YamlErbParser`.
- **`Mash#with_accessors!`** (`mash.rb:121`) extends
  `Extensions::Mash::DefineAccessors` (153 lines).

OmniAuth calls neither, and under OmniAuth alone both raise `NameError` in
Ruby, because it never loads `hashie.rb`. Both are left out (Open question 1).

Nothing else in `mash_spec.rb` reaches outside the nine files.

### 3. Packages and enrollment

- **`@blazetrails/hashie`** (`packages/hashie`) depends on
  `@blazetrails/ruby-compat` only.
- **`@blazetrails/omniauth`** (`packages/omniauth`) depends on
  `@blazetrails/hashie`, `@blazetrails/rack`, `@blazetrails/rack-protection`
  and `@blazetrails/ruby-compat`.

Each is modelled on `packages/warden` and is published. File paths follow the
gem: `lib/hashie/extensions/key_conflict_warning.rb` is
`packages/hashie/lib/extensions/key-conflict-warning.ts`, and
`spec/omniauth/strategy/paths_spec.rb` is
`packages/omniauth/test/strategy/paths.test.ts`.

The vendor PR lands both sources with `compareApi` and `compareTests` off,
because `extract-ts-api.ts` refuses a package with no `dist`. Each package's
setup story turns both on, so every later story is measured.

`parity:api` reads the whole of hashie's `lib/hashie`, so the files outside the
closure are `unportedFiles` rows in `packages/hashie/parity.config.ts`, as
pagy's Sequel and search files are. They are `PERMANENT` (Open question 2). `load` and `with_accessors!` sit in a file that is ported, so if Open
question 1 leaves them out they are `SCOPED_SKIP_GROUPS` entries for `mash.rb`
(`parity/conventions.ts`), not file rows.

### 4. `Mash` is a Proxy on the prototype chain

`Mash#method_missing` (`mash.rb:500-517`) and `#respond_to_missing?` (`:473`)
are a new row in trails' `docs/method-missing-definers.md`, status **Proxy
(proto chain)**, the same as
`thor/core_ext/hash_with_indifferent_access.rb`. The worked example is
`packages/thor/lib/core-ext/hash-with-indifferent-access.ts`: a `Proxy` over
`Object.create(parent.prototype)` is spliced above the class's prototype, so
`instanceof` keeps working and the trap runs only for a name the object does
not already answer.

`Hashie.Hash` extends ruby-compat's `Hash`, not a plain object. `Mash` needs the
`default` and `default_proc` seats, a freeze that raises, and keys that are not
strings (`convert_key` leaves `1` alone, `mash.rb:602-606`).

`mash.get(key)` is Ruby's `mash[key]`. A property read is Ruby's
`mash.name`:

| Ruby                      | trails                          | Arm                                   |
| ------------------------- | ------------------------------- | ------------------------------------- |
| `mash.name`               | `mash.name`                     | `self[name]`; a missing key is `null` |
| `mash.name = "x"`         | `mash.name = "x"`               | `set` trap, `assign_property`         |
| `mash.name?`              | `mash.isName`                   | `!!self[name]`, with Ruby truthiness  |
| `mash.name!`              | `mash.nameBang`                 | `initializing_reader`                 |
| `mash.name_`              | `mash.name_`                    | `underbang_reader`                    |
| `mash[:name]`, `["name"]` | `mash.get("name")`              | `custom_reader`                       |
| `mash.name { \|v\| … }`   | `mash.customReader("name", fn)` | a property read takes no block        |

Rules every `Mash` story follows:

- **A stored key wins.** Ruby returns `self[method_name]` when
  `key?(method_name)`, before it looks at a suffix. The trap asks that first
  too, so a stored key spelled `isAdmin` or `name_` reads as itself. Only a
  miss is read as a suffix.
- **A read with arguments or a block is an explicit call.** Ruby allows
  `mash.abc("x")` (`mash_spec.rb:71`). A property cannot take arguments, so the
  spec goes through `mash.methodMissing("abc", "x")`.
- **The `is…` read is the settled rule** (CLAUDE.md, "Ruby protocol methods
  with a different JS mechanism"). `…Bang` is new to a trap and follows
  `docs/ruby-ts-conventions.md`'s `name!` row.
- **Protocol probes stay silent.** `PROTOCOL_PROBES` and `KERNEL_METHODS` are
  skipped unless the key is stored. A strategy's `authHash()` is async (§ 6),
  so `await` reads `then` off every `AuthHash`.
- **Ruby ivars never go through the trap.** A `_subset` assignment would become
  a key. An ivar is a `#private` field, and the code must not depend on a
  subclass field before `super()` returns.
- **Construction order.** `Mash#initialize` runs `deep_update` and only then
  sets the default (`mash.rb:138-141`). The constructor calls `super()` with no
  default, updates, and then calls `setDefault` / `setDefaultProc`, so a
  raising default block does not run during construction
  (`mash_spec.rb:344-351`).
- **Conversion goes by class.** `convert_value` (`mash.rb:608-623`)
  tests in this order: the receiver's own class is always dupped; any other
  `Hashie::Hash` is kept, or dupped when `duping`; every other hash, a plain
  object or a ruby-compat `Hash`, is wrapped in the receiver's class; an array
  becomes a `Hashie::Array`. A class instance that is not a hash is left alone,
  so a plain object is recognised by its prototype.
- **`inherited`** in `KeyConflictWarning` is an own-property memo guard
  (CLAUDE.md, "`inherited` is deferred to own-property memo guards").
- **The conflict warning checks JS members.** `log_collision?` asks
  `respond_to?(key)`. In trails the names that hide a key are `Map`'s as well
  as `Mash`'s: `size`, `set`, `values`, `entries`. The check runs against the
  JS prototype, since that is what breaks `mash.size`.

### 5. `AuthHash` and `KeyStore`

`KeyStore`, `AuthHash`, `InfoHash` and `Strategy::Options` port line for line
over `Mash`.

- `InfoHash#name` (`auth_hash.rb:33-39`) hides the `name` key behind a
  computed reader. In trails it is an accessor, because `auth.info.name` must
  read the same whether the name is stored or computed. Its setter writes the
  key. `name?` is the getter `isName`, matching the trap's `isEmail`.
- `AuthHash#valid?` is `isValid()`. It reads `this.isUid` and `this.isProvider`
  through the trap, as Ruby reads `uid?` and `provider?`.
- The `slice`, `except`, `select` and `reject` overrides mark their result as a
  subset, so `to_hash` does not add a computed name to it.

### 6. Strategies

- **`rescue StandardError` follows the repo idiom:** a ruby-compat `Exception`
  that is not a `StandardError` is raised again, and everything else, a native JS
  error included, is handled, as in
  `packages/rack-protection/lib/authenticity-token.ts:46`.
- **Dispatch is async.** A trails Rack app may return a promise, so `call`,
  `call!`, `phase_call`, `call_app!`, the phases, `fail!` and the hooks are
  awaited. Each `rescue` wraps the awaited call, which is how a downstream
  error still sets `omniauth.error.app` and is raised again.
- **The session is awaited.** `ActionDispatch::Request::Session`'s `get`, `set`
  and `delete` are async
  (`packages/actionpack/lib/action-dispatch/request/session.ts:162,208,252`).
  Every read through `SignIns` and the phases is awaited. Warden shipped this
  bug and needed a follow-up
  (`warden-session-serializer-awaits-async-rack-session`).
- **`uid`, `info`, `credentials`, `extra` and `auth_hash` are async.** A
  strategy's `uid { raw_info["id"] }` block fetches from the provider, which
  cannot be synchronous in JS. `compile_stack` awaits each block in Ruby's
  order. `skip_info?` awaits its callable.
- **Path methods stay sync.** `request_path`, `callback_path` and the `on_…?`
  predicates are read inside other synchronous predicates and memoized. A path
  or `full_host` callable must return its value directly.
- **The class-level DSL.** `uid`, `info`, `extra` and `credentials` on
  `ClassMethods` come from a `class_eval` over a closed list, so they are
  written out. The blocks run with the strategy as `this`.
- **`included`** (`strategy.rb:24-31`) is the `included` hook: it registers
  the class, extends `ClassMethods` and declares three options.
- **`provider "developer"`** looks the class up with
  `constGet(OmniAuth.Strategies, camelize(name), false)` and turns a
  `NameError` into the gem's `LoadError`. A strategy package seats its class
  on `OmniAuth.Strategies`.
- **`dup` and `path_probe`** use `rbObjDup` with `initializeCopy`. `path_probe`
  shares options where `dup` copies them, and both must be kept.
- **Hook names are a closed set.** `run_hook` takes a name from a closed list of five,
  so it reads a typed registry and not `rbFSend`.
- **`redirect` and encodings.** A JS string has no encoding tag, so
  `escape_javascript` and `ascii_compatible_uri` port the UTF-8 and binary
  (`Uint8Array`) arms only.
- **`Form::DEFAULT_CSS`** is `form.css` as a string constant in `form.ts`. Ruby
  reads the file at load; an import must not touch the filesystem.

### 7. Examples that cannot be ported

These are parked as `it.skip` under a `PERMANENT-SKIP:` line, each citing the
`docs/porting/` section named. Each story rechecks its own.

| Examples                                                                                                                                                                                                    | Section                             |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| `strategy_spec.rb`, 13 examples with a URI in another encoding or a text string with invalid bytes: `:671`, `:688`, `:694`, `:700`, `:706`, `:758`, `:764`, `:772`, `:779`, `:786`, `:842`, `:862`, `:1545` | A String has no encoding tag either |
| `mash_spec.rb:703` and `:735`, which count allocations                                                                                                                                                      | Runtime facts Node does not expose  |

### 8. `omniauth-rails_csrf_protection`

`omniauth-rails_csrf_protection` 2.0.1
(`https://github.com/cookpad/omniauth-rails_csrf_protection`, tag `v2.0.1`,
commit `c4f53d72e6a278c02f1a6d294c4f8004354ee0b7`, MIT, © 2019 Cookpad Inc.)
replaces OmniAuth's Rack-level token check with Rails' own. Its Railtie sets
`OmniAuth.config.request_validation_phase = TokenVerifier.new`
(`lib/omniauth/rails_csrf_protection/railtie.rb:5-9`). `TokenVerifier`
(`token_verifier.rb`, 72 lines) includes
`ActionController::RequestForgeryProtection` and raises
`ActionController::InvalidAuthenticityToken` unless `verified_request?`. This is
the standard setup for a Rails app using OmniAuth 2 with Devise, so the trails
port ships it rather than leaving the core gem's rack-protection check as the
only option.

- **Package:** `@blazetrails/omniauth-rails-csrf-protection` (`omniauth-rails_csrf_protection`
  in kebab-case), depending on `@blazetrails/omniauth`,
  `@blazetrails/actionpack` and `@blazetrails/trailties`, per its gemspec
  (`actionpack >= 4.2`, `omniauth ~> 2.0`).
- **Rails 8.1 arm only.** `token_verifier.rb:17-28` branches on
  `ActionPack.version >= 8.1.a`. trails tracks 8.1, so the port takes that arm
  (`config` delegated to `ActionController::Base.config`, then the include).
  The `< 8.1` arm, built on `ActiveSupport::Configurable`, is a permanent row.
- **Async.** trails' `isVerifiedRequest`
  (`packages/actionpack/lib/action-controller/metal/request-forgery-protection.ts:497`)
  is async, so `TokenVerifier#call` is async, and the strategy's request phase
  awaits `request_validation_phase` (§ 6, "Dispatch is async").
- **Tests:** `test/application_test.rb` (4) and `test/integration_test.rb` (1)
  boot a Rails app; the port boots a trails app.

## Non-goals

- **The rest of hashie:** `Dash`, `Trash`, `Clash`, `Rash`, coercion, the
  `deep_*` extensions, `Persistable`, the YAML parsers, the railtie and the nine
  optional `Mash` extensions. OmniAuth reaches none of them.
- **Provider strategies:** `omniauth-oauth2`, `omniauth-facebook`,
  `omniauth-openid` and the rest are separate gems. Only the bundled
  `Developer` strategy is ported.
- **Devise's side:** `devise-omniauth` and
  `devise-test-app-initializer-omniauth-providers` stay in RFC 0273. This RFC
  unblocks the first.

## Alternatives considered

- **Base `KeyStore` on an ActiveSupport class.** Rejected. `OrderedOptions` and
  `HashWithIndifferentAccess` each miss part of what OmniAuth reads: method
  access, `?` predicates, string-keyed indifferent access and nested
  conversion together. It would also change the superclass under three classes,
  and `auth.is_a?(Hashie::Mash)` would stop holding.
- **Port all of hashie.** Rejected: 5,880 lib lines, of which OmniAuth loads
  1,130.
- **Put `Mash` inside `packages/omniauth`.** Rejected. It is a different gem
  with its own suite, and strategy gems use `Hashie::Mash` directly.
- **Pin hashie 6.0.0.** Rejected for now, because the OAuth2 strategy gems cap
  hashie below 6 (§ 1).
- **Wrap an npm library such as Passport.** Rejected: a different API with no
  Ruby counterpart.

## Rollout

Phase 1 is already done. Phases 2 to 5 are 27 stories, filed under `stories/`,
and come to about 11,110 lines.
Estimates are trails lines, lib and tests, under the 700 ceiling. Gem files
carry many comment lines that are not ported, so an estimate can be below the
Ruby line count.

| Phase | Story                                          | Scope                                                                                                                                                           | est-loc | Depends on                                                               |
| ----: | ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------: | ------------------------------------------------------------------------ |
|     2 | `hashie-package-setup`                         | Package, enrollment, unported-files rows, `version.rb`, `logger.rb`, their 2 examples                                                                           |     300 | —                                                                        |
|     2 | `hashie-hash-array-utils`                      | `hash`, `array`, `utils`, `stringify_keys`, both `pretty_inspect`; 46 examples, less the `hash_spec.rb` ones that build a `Mash`, which land with `hashie-mash` |     600 | `hashie-package-setup`                                                   |
|     2 | `hashie-mash`                                  | `mash.rb`, `key_conflict_warning.rb`, the Proxy and its table row; `mash_spec.rb:1-138`, 24 examples                                                            |     650 | `hashie-hash-array-utils`                                                |
|     2 | `hashie-mash-spec-warnings-and-updating`       | `mash_spec.rb:139-485`, 36 examples                                                                                                                             |     500 | `hashie-mash`                                                            |
|     2 | `hashie-mash-spec-access-and-conversion`       | `mash_spec.rb:486-848`, 48 examples                                                                                                                             |     400 | `hashie-mash`                                                            |
|     2 | `hashie-mash-spec-derived-and-serialized`      | `mash_spec.rb:991-1290`, 39 examples                                                                                                                            |     350 | `hashie-mash`                                                            |
|     3 | `omniauth-package-setup`                       | Package, enrollment, `version.rb`                                                                                                                               |     200 | —                                                                        |
|     3 | `omniauth-auth-hash`                           | `key_store.rb`, `auth_hash.rb`, the `mock_auth` settings; 38 examples                                                                                           |     420 | `hashie-mash`, `omniauth-configuration`                                  |
|     3 | `omniauth-configuration`                       | `omniauth.rb` less `mock_auth`, `form.rb`, `failure_endpoint.rb`, `authenticity_token_protection.rb`; `utils_spec.rb`, 11 of 12 examples                        |     620 | `omniauth-package-setup`                                                 |
|     3 | `omniauth-strategy-modules`                    | `strategy/{class_methods,fetchers,hosts,paths,sign_ins,test_mode}.rb`                                                                                           |     550 | `omniauth-auth-hash`                                                     |
|     3 | `omniauth-strategy`                            | `strategy.rb`, `ExampleStrategy`; `class_methods`, `fetchers` and `test_mode` specs, 17 examples                                                                |     650 | `omniauth-strategy-modules`                                              |
|     3 | `omniauth-builder-and-developer`               | `builder.rb`, `strategies/developer.rb`; 26 examples                                                                                                            |     450 | `omniauth-strategy`                                                      |
|     3 | `omniauth-test-support`                        | `test.rb`, `test/*.rb`; 47 examples, 7 of them run from the macros                                                                                              |     420 | `omniauth-builder-and-developer`                                         |
|     4 | `omniauth-spec-configuration`                  | `configuration_spec.rb`, `omniauth_spec.rb`, and the 7 `failure_endpoint_spec.rb` examples that need `ExampleStrategy`; 42 examples                             |     400 | `omniauth-strategy`                                                      |
|     4 | `omniauth-spec-form-failure-and-token`         | `form`, `failure_endpoint` and `authenticity_token_protection` specs, less those 7; 44 examples                                                                 |     480 | `omniauth-configuration`                                                 |
|     4 | `omniauth-spec-hosts-paths-sign-ins`           | `hosts`, `paths` and `sign_ins` specs; 66 examples                                                                                                              |     650 | `omniauth-strategy`                                                      |
|     4 | `omniauth-strategy-spec-options`               | `strategy_spec.rb:1-402`, 51 examples                                                                                                                           |     400 | `omniauth-strategy`                                                      |
|     4 | `omniauth-strategy-spec-redirect`              | `strategy_spec.rb:403-957`, 81 examples                                                                                                                         |     560 | `omniauth-strategy`                                                      |
|     4 | `omniauth-strategy-spec-paths-and-hooks`       | `strategy_spec.rb:958-1397`, 52 examples                                                                                                                        |     450 | `omniauth-strategy`                                                      |
|     4 | `omniauth-strategy-spec-phases-and-mocks`      | `strategy_spec.rb:1398-1932`, 69 examples                                                                                                                       |     540 | `omniauth-strategy`                                                      |
|     4 | `omniauth-strategy-spec-token-and-setup`       | `strategy_spec.rb:1933-2284`, 35 examples                                                                                                                       |     360 | `omniauth-strategy`                                                      |
|     5 | `rack-protection-awaits-async-session`         | `AuthenticityToken`, `SessionHijacking` and `Base#drop_session` await the session                                                                               |     250 | —                                                                        |
|     5 | `omniauth-in-a-trails-app`                     | Boot a trails app with `OmniAuth::Builder` and `Developer`, and sign in end to end                                                                              |     300 | `omniauth-builder-and-developer`, `rack-protection-awaits-async-session` |
|     5 | `vendor-omniauth-rails-csrf-protection-source` | Vendor `omniauth-rails_csrf_protection` v2.0.1 (§ 8)                                                                                                            |      60 | —                                                                        |
|     5 | `omniauth-rails-csrf-token-verifier`           | Package, `version.rb`, `token_verifier.rb` (8.1 arm)                                                                                                            |     150 | `vendor-omniauth-rails-csrf-protection-source`                           |
|     5 | `omniauth-rails-csrf-protection-port`          | `railtie.rb`, 5 tests                                                                                                                                           |     200 | `omniauth-rails-csrf-token-verifier`, `omniauth-builder-and-developer`   |
|     5 | `omniauth-parity-closeout`                     | READMEs, remaining gate rows, and unblocking `devise-omniauth`                                                                                                  |     200 | every story above                                                        |

Four notes on the cuts:

- The configuration defaults read two constants from `SignIns`
  (`omniauth.rb:51-52`). `omniauth-configuration` ships without those two
  settings, and `omniauth-strategy-modules` adds them with the module that owns
  the constants.
- `omniauth-package-setup`, `omniauth-configuration`,
  `omniauth-spec-form-failure-and-token` and `omniauth-rails-csrf-token-verifier` do
  not need `Mash`, so they run beside `hashie-mash`. The `mock_auth` default builds an
  `AuthHash` (`omniauth.rb:48`), so it lands with `omniauth-auth-hash`.
- `omniauth-strategy-modules` lands lib code with no specs, because every
  example for those modules includes `Strategy`. The next story brings the
  first ones.
- `rack-protection-awaits-async-session` fixes a gap this port would expose.
  `AuthenticityToken` and `SessionHijacking` read the session synchronously
  (`packages/rack-protection/lib/authenticity-token.ts:37,68-73`,
  `session-hijacking.ts:14-24`), where Ruby's reads are
  `authenticity_token.rb:148-149` and `session_hijacking.rb:21-28`. A trails
  app's session is async, so the token is never stored. OmniAuth's default
  request check goes through it. It was found by reading the code and has not
  been reproduced in a running app. It depends on nothing here and can land
  first.

Phases map to clusters in order: 2 is `oa-hashie`, 3 is `oa-core`, 4 is
`oa-specs` and 5 is `oa-app`.

## Verification

- `parity:api`: 100% of omniauth's methods, and 100% of hashie's outside its
  unported-files rows. `parity:api:extra` reports no untagged extra in either
  package.
- `parity:test`: all 579 omniauth examples and the 206 closure examples are
  matched, or skipped under a cited `PERMANENT-SKIP:`. The 13 `Mash.load`
  examples are parked under `PERMANENT-SKIP:` (Open question 1).
- A trails app signs in through `Developer` from form to callback, with the
  token check on.
- With `@blazetrails/omniauth-rails-csrf-protection` loaded, the request phase
  rejects a POST without Rails' authenticity token and accepts one with it.
- `devise-omniauth` is unblocked.

## Open questions

All resolved by the operator on 2026-12-16:

1. **`Mash.load` and `with_accessors!`.** Left out. Both are
   `SCOPED_SKIP_GROUPS` entries for `mash.rb` (`parity/conventions.ts`), and
   `Mash.load`'s 13 examples (`mash_spec.rb:849-990`) are parked under a
   `PERMANENT-SKIP:` line: it evaluates ERB by default and Node has no Ruby
   evaluator. `with_accessors!` is tested only by `DefineAccessors`' own spec
   file, which is not ported. `hashie-package-setup` writes the skips.
2. **The rest of hashie is permanent.** Every `lib/hashie` file outside the
   nine-file closure is a `PERMANENT` unported-files row, by operator ruling,
   recorded in `packages/hashie/CLAUDE.md` as pagy's search classes are.
3. **`Strategy#initialize` is inlined per strategy.** Each class that includes
   `OmniAuth::Strategy` carries `strategy.rb:50-68` in its own constructor,
   tagged `@inlinedFrom OmniAuth::Strategy#initialize`, per CLAUDE.md, "A
   module's `initialize` is inlined into the constructor". `Developer`,
   the spec helper's `ExampleStrategy` and every future strategy package do the
   same. `OmniAuth::Strategy#initialize` is added to the closed hook list in
   `packages/parity/eslint/inlined-from-placement.mjs`, so the tag is admitted
   and `pnpm parity:api:inlined` checks each copy against the Ruby body.
   `omniauth-strategy` carries this.
4. **Snake_case names, as recommended.**
   - Keys a strategy puts in an auth hash (`first_name`, `raw_info`) are
     camelCase (`auth.info.firstName`). `Mash` never changes a key's case, so a
     strategy that stores a provider's raw payload keeps the provider's
     spelling.
   - Failure types (`:invalid_host`, `:authenticity_error`), which appear in
     `/auth/failure?message=…`, are kebab-case (`invalid-host`), as names a
     user sees are.
   - Rack env keys (`omniauth.auth`, `omniauth.error.type`) stay verbatim, as
     `rack.session` does.

## Changelog

- 2026-12-11: initial draft.
- 2026-12-11: hashie pinned at 5.2.0, checked against devise 5.0.4; vendoring
  landed in trails#11370; the rack-protection fix is its own story.
- 2026-12-16: stories filed from the Rollout table; `omniauth-rails_csrf_protection`
  moved from Non-goals into scope (§ 8, two stories), at the operator's request.
- 2026-12-16: open questions 1-4 resolved by the operator; question 3 inlines
  `Strategy#initialize` into each strategy's constructor.
- 2026-12-17: stories re-cut so omniauth setup, configuration and the Rails token
  verifier do not wait for `hashie-mash`; two missing dependencies added; scrambled
  example counts in eight spec stories corrected.
