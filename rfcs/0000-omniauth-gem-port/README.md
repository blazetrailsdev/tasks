---
rfc: "0000-omniauth-gem-port"
title: "@blazetrails/omniauth: port the OmniAuth core gem, and the part of Hashie its Mash needs"
status: draft
created: 2026-12-11
updated: 2026-12-11
owner: "@deanmarano"
packages:
  - hashie
  - omniauth
  - rack-protection
  - devise
clusters:
  - oa-vendor
  - oa-hashie
  - oa-core
  - oa-specs
related-rfcs:
  - "0220-warden-gem-port"
  - "0273-devise-gem-port"
---

<!-- Unnumbered until merge. -->

# RFC — Port the OmniAuth core gem and `Hashie::Mash`

## Summary

Port the `omniauth` gem (2.4.2) to a new published package,
`@blazetrails/omniauth`, and the part of the `hashie` gem (6.0.0) that
`Hashie::Mash` needs to `@blazetrails/hashie`. OmniAuth is the Rack framework
for signing in through another provider. It uses hashie only as
`Hashie::Mash`, the base class of `AuthHash`, `AuthHash::InfoHash` and
`Strategy::Options`, so the rest of hashie stays out of scope.

This RFC files no stories. The breakdown is in [Rollout](#rollout); the story
files are written after review. The first one, vendoring both gems, is open as
a draft trails PR alongside this RFC.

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

Both pins are the newest release on rubygems.org as of 2026-12-11. Neither gem
is in Rails' `Gemfile.lock`, so this RFC is the pins' authority, as RFC 0220 is
warden's.

| Gem      | Tag      | Commit                                     | Dependency it satisfies               |
| -------- | -------- | ------------------------------------------ | ------------------------------------- |
| omniauth | `v2.4.2` | `2045f32693592360488c833b1505658dceddcd03` | devise's `gem "omniauth", ">= 1.0.0"` |
| hashie   | `v6.0.0` | `5d5d5161da6e3512e01cf71202a4223aa9910582` | omniauth's `hashie >= 3.5.2`          |

Line counts are `wc -l` at the tags. Example counts are from running the suites
on ruby 3.3.11, not from grepping for `it`.

| Scope                      | Lib files | Lib lines | Spec lines | Examples |
| -------------------------- | --------: | --------: | ---------: | -------: |
| omniauth, whole gem        |        20 |     1,716 |      4,978 |      579 |
| hashie, `Mash` closure     |         9 |     1,136 |      1,792 |      218 |
| hashie, `version.rb`       |         1 |         5 |         24 |        2 |
| **Total, without option**  |    **30** | **2,857** |  **6,794** |  **799** |
| hashie `YamlParser` option |         1 |        81 |         31 |        — |

The `hashie` rows' spec lines are `mash`, `hash`, `array`, `utils` and
`stringify_keys`, then `hashie_spec.rb` and `version_spec.rb`. Much of each
`lib` file is YARD comment.

**The pair works together.** hashie 6.0.0 has breaking changes to `Mash`, and
devise's own lockfile resolves an older omniauth. omniauth 2.4.2's full suite
was run against hashie 6.0.0: 579 examples, 0 failures.

### 2. What `Hashie::Mash` needs

The closure was checked by loading it, not by scanning `require` lines.
`require "hashie/mash"`, which is what `key_store.rb` does, loads exactly nine
files, and converting, merging, inspecting, digging and logging load no others:

| Ruby file (`lib/hashie/`)            | Lines | Role                                                       |
| ------------------------------------ | ----: | ---------------------------------------------------------- |
| `mash.rb`                            |   654 | `Mash`                                                     |
| `hash.rb`                            |    78 | `Hashie::Hash`, `Mash`'s superclass (`to_hash`, `to_json`) |
| `array.rb`                           |    24 | `Hashie::Array`, what `convert_value` builds               |
| `utils.rb`                           |    56 | `method_information`, for the conflict warning             |
| `logger.rb`                          |    35 | `Hashie.logger`                                            |
| `extensions/key_conflict_warning.rb` |    90 | `disable_warnings`                                         |
| `extensions/stringify_keys.rb`       |   127 | `stringify_keys`                                           |
| `extensions/pretty_inspect.rb`       |    33 | `inspect`                                                  |
| `extensions/array/pretty_inspect.rb` |    39 | `inspect`                                                  |

Two `Mash` methods reach past those nine, through autoloads that only
`lib/hashie.rb` declares:

- **`Mash.load`** (`mash.rb:92-101`) defaults to
  `Extensions::Parsers::YamlParser`.
- **`Mash#with_accessors!`** (`mash.rb:121`) extends
  `Extensions::Mash::DefineAccessors` (155 lines).

OmniAuth calls neither, and under OmniAuth alone both raise `NameError` in
Ruby, because it never loads `hashie.rb`. Open question 1 decides them.

`mash_spec.rb` itself reaches outside the nine files in two more places: one
example builds a `Hashie::Dash` (`:570`) and one selects `YamlErbParser`
(`:1058`). § 7 covers both.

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
pagy's Sequel and search files are. Open question 2 decides what those rows
say.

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
strings (`convert_key` leaves `1` alone, `mash.rb:604-608`).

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
- **Conversion tests the exact class.** `convert_value` (`mash.rb:610-626`)
  wraps a plain object or an exact ruby-compat `Hash`, and keeps any other
  `Hash` subclass by identity.
- **`inherited`** in `KeyConflictWarning` is an own-property memo guard
  (CLAUDE.md, "`inherited` is deferred to own-property memo guards").
- **The conflict warning checks JS members.** `_log_collision?` asks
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
- **Open-set hook names.** `run_hook` takes a name from a closed list of five,
  so it reads a typed registry and not `rbFSend`.
- **`redirect` and encodings.** A JS string has no encoding tag, so
  `escape_javascript` and `ascii_compatible_uri` port the UTF-8 and binary
  (`Uint8Array`) arms only.

### 7. Examples that cannot be ported

These are parked as `it.skip` under a `PERMANENT-SKIP:` line, each citing the
CLAUDE.md section named. Each story rechecks its own.

| Examples                                                                                                                         | Section                             |
| -------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| `strategy_spec.rb`: URIs tagged Windows-1252, Shift_JIS, ISO-8859-1, UTF-16, UTF-32, ISO-2022-JP, and strings with invalid bytes | A String has no encoding tag either |
| `mash_spec.rb:806` and `:838`, which count allocations                                                                           | Runtime facts Node does not expose  |
| `mash_spec.rb:1058`, ERB evaluated by `YamlErbParser`                                                                            | Runtime facts Node does not expose  |

`mash_spec.rb:570` needs `Hashie::Dash`, which is out of scope. It is skipped
with whatever reason Open question 2 settles for the rest of hashie.

## Non-goals

- **The rest of hashie:** `Dash`, `Trash`, `Clash`, `Rash`, coercion, the
  `deep_*` extensions, `Persistable`, the ERB parser, the railtie and the nine
  optional `Mash` extensions. OmniAuth reaches none of them.
- **Provider strategies:** `omniauth-oauth2`, `omniauth-facebook`,
  `omniauth-openid` and the rest are separate gems. Only the bundled
  `Developer` strategy is ported.
- **`omniauth-rails_csrf_protection`:** a separate gem that checks Rails' own
  token. The core gem's `AuthenticityTokenProtection` is ported.
- **Devise's side:** `devise-omniauth` and
  `devise-test-app-initializer-omniauth-providers` stay in RFC 0273. This RFC
  unblocks the first.

## Alternatives considered

- **Base `KeyStore` on an ActiveSupport class.** Rejected. `OrderedOptions` and
  `HashWithIndifferentAccess` each miss part of what OmniAuth reads: method
  access, `?` predicates, string-keyed indifferent access and nested
  conversion together. It would also change the superclass under three classes,
  and `auth.is_a?(Hashie::Mash)` would stop holding.
- **Port all of hashie.** Rejected: 5,896 lib lines, of which OmniAuth loads
  1,136.
- **Put `Mash` inside `packages/omniauth`.** Rejected. It is a different gem
  with its own suite, and strategy gems use `Hashie::Mash` directly.
- **Pin hashie 5.x.** Rejected. omniauth's suite passes on 6.0.0, and a port
  starting on an old major would need the bump procedure at once.
- **Wrap an npm library such as Passport.** Rejected: a different API with no
  Ruby counterpart.

## Rollout

Story slugs are proposals; nothing is filed until this RFC is reviewed.
Estimates are trails lines, lib and tests, under the 700 ceiling. Gem files
carry many comment lines that are not ported, so an estimate can be below the
Ruby line count.

| Phase | Story                                     | Scope                                                                                                                                                           | est-loc | Depends on                       |
| ----: | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------: | -------------------------------- |
|     1 | `vendor-omniauth-and-hashie`              | Both sources, lockfile, `vendor/README.md`                                                                                                                      |      80 | —                                |
|     2 | `hashie-package-setup`                    | Package, enrollment, unported-files rows, `version.rb`, `logger.rb`, their 2 examples                                                                           |     300 | 1                                |
|     2 | `hashie-hash-array-utils`                 | `hash`, `array`, `utils`, `stringify_keys`, both `pretty_inspect`; 46 examples, less the `hash_spec.rb` ones that build a `Mash`, which land with `hashie-mash` |     600 | setup                            |
|     2 | `hashie-mash`                             | `mash.rb`, `key_conflict_warning.rb`, the Proxy and its table row; `mash_spec.rb:1-138`                                                                         |     650 | previous                         |
|     2 | `hashie-mash-spec-warnings-and-updating`  | `mash_spec.rb:139-588`                                                                                                                                          |     500 | `hashie-mash`                    |
|     2 | `hashie-mash-spec-access-and-conversion`  | `mash_spec.rb:589-951`, 48 examples                                                                                                                             |     400 | `hashie-mash`                    |
|     2 | `hashie-mash-spec-derived-and-serialized` | `mash_spec.rb:1109-1408`, 39 examples                                                                                                                           |     350 | `hashie-mash`                    |
|     2 | `hashie-mash-load` (Open question 1)      | `Mash.load`, `YamlParser`; `mash_spec.rb:952-1108`                                                                                                              |     330 | `hashie-mash`                    |
|     3 | `omniauth-package-setup`                  | Package, enrollment, `version.rb`, `key_store.rb` and its 3 examples                                                                                            |     250 | `hashie-mash`                    |
|     3 | `omniauth-auth-hash`                      | `auth_hash.rb`; 34 examples                                                                                                                                     |     350 | setup                            |
|     3 | `omniauth-configuration`                  | `omniauth.rb`, `form.rb`, `failure_endpoint.rb`, `authenticity_token_protection.rb`; `utils_spec.rb`                                                            |     650 | `omniauth-auth-hash`             |
|     3 | `omniauth-strategy-modules`               | `strategy/{class_methods,fetchers,hosts,paths,sign_ins,test_mode}.rb`                                                                                           |     550 | `omniauth-configuration`         |
|     3 | `omniauth-strategy`                       | `strategy.rb`, `ExampleStrategy`; `class_methods`, `fetchers` and `test_mode` specs, 17 examples                                                                |     650 | previous                         |
|     3 | `omniauth-builder-and-developer`          | `builder.rb`, `strategies/developer.rb`; 26 examples                                                                                                            |     450 | `omniauth-strategy`              |
|     3 | `omniauth-test-support`                   | `test.rb`, `test/*.rb`; 47 examples, 7 of them run from the macros                                                                                              |     420 | `omniauth-strategy`              |
|     4 | `omniauth-spec-configuration`             | `configuration_spec.rb`, `omniauth_spec.rb`; 35 examples                                                                                                        |     350 | `omniauth-strategy`              |
|     4 | `omniauth-spec-form-failure-and-token`    | `form`, `failure_endpoint` and `authenticity_token_protection` specs; 51 examples                                                                               |     530 | `omniauth-configuration`         |
|     4 | `omniauth-spec-hosts-paths-sign-ins`      | 66 examples                                                                                                                                                     |     650 | `omniauth-strategy`              |
|     4 | `omniauth-strategy-spec-options`          | `strategy_spec.rb:1-402`, 51 examples                                                                                                                           |     400 | `omniauth-strategy`              |
|     4 | `omniauth-strategy-spec-redirect`         | `strategy_spec.rb:403-957`, 81 examples                                                                                                                         |     560 | `omniauth-strategy`              |
|     4 | `omniauth-strategy-spec-paths-and-hooks`  | `strategy_spec.rb:958-1397`, 52 examples                                                                                                                        |     450 | `omniauth-strategy`              |
|     4 | `omniauth-strategy-spec-phases-and-mocks` | `strategy_spec.rb:1398-1932`, 69 examples                                                                                                                       |     540 | `omniauth-strategy`              |
|     4 | `omniauth-strategy-spec-token-and-setup`  | `strategy_spec.rb:1933-2284`, 35 examples                                                                                                                       |     360 | `omniauth-strategy`              |
|     5 | `omniauth-in-a-trails-app`                | Boot a trails app with `OmniAuth::Builder` and `Developer`, and sign in end to end                                                                              |     300 | `omniauth-builder-and-developer` |
|     5 | `omniauth-parity-closeout`                | READMEs, remaining gate rows, and unblocking `devise-omniauth`                                                                                                  |     200 | all                              |

Three notes on the cuts:

- The configuration defaults read two constants from `SignIns`
  (`omniauth.rb:51-52`). `omniauth-configuration` ships without those two
  settings, and `omniauth-strategy-modules` adds them with the module that owns
  the constants.
- `omniauth-strategy-modules` lands lib code with no specs, because every
  example for those modules includes `Strategy`. The next story brings the
  first ones.
- `omniauth-in-a-trails-app` covers one known gap.
  `Rack::Protection::AuthenticityToken` reads the session synchronously
  (`isAccepts` calls `setToken(session)` without awaiting), and a trails app's
  session is async. OmniAuth's default request check goes through it. The story
  fixes `packages/rack-protection` or files the fix there first.

## Verification

- `parity:api`: 100% of omniauth's methods, and 100% of hashie's outside its
  unported-files rows. `parity:api:extra` reports no untagged extra in either
  package.
- `parity:test`: all 579 omniauth examples and the 218 closure examples are
  matched, or skipped under a cited `PERMANENT-SKIP:`. No other skips, apart
  from `mash_spec.rb:570`.
- A trails app signs in through `Developer` from form to callback, with the
  token check on.
- `devise-omniauth` is unblocked.

## Open questions

1. **`Mash.load` and `with_accessors!`.** The scope set for this work leaves
   the parsers and `DefineAccessors` out, but both methods are on `Mash`
   itself. Recommendation: port `Mash.load` with `YamlParser` (81 lines, and
   ruby-compat already has `Psych.safeLoad`), because 15 of `mash_spec.rb`'s
   examples cover it. Leave `with_accessors!` out with `DefineAccessors`, whose
   own spec file is the only thing that tests it. If the answer is no, the
   `hashie-mash-load` story is dropped and those 15 examples are skipped.
2. **Is the rest of hashie permanent or backlog?** An unported-files row is
   either `PERMANENT` or names a story. Recommendation: permanent by operator
   ruling, recorded in `packages/hashie/CLAUDE.md`, as pagy's search classes
   are. The alternative is stories in the standing `hashie` backlog RFC, which
   is created automatically once the package lands.
3. **Where does `Strategy#initialize` go?** Every strategy does
   `include OmniAuth::Strategy` and inherits its 20-line `initialize`
   (`strategy.rb:50-68`). trails inlines a module's `initialize` into each
   including class's constructor, but here the includers are an open set: every
   strategy package would carry its own copy. The `isModuleIncluded` guard does
   not help, because a strategy has no framework base class to put it in.
   Recommendation: export the body as one `this`-typed function that each
   strategy's constructor calls, with a `@noRailsEquivalent PERMANENT` receipt
   and a line in CLAUDE.md. `Developer` uses it too. This gates
   `omniauth-strategy-modules`.
4. **How are the gem's own snake_case names spelled?** Three groups:
   - Keys a strategy puts in an auth hash (`first_name`, `raw_info`).
     Recommendation: camelCase, so `auth.info.firstName` works. `Mash` never
     changes a key's case, so a strategy that stores a provider's raw payload
     keeps the provider's spelling.
   - Failure types (`:invalid_host`, `:authenticity_error`), which appear in
     `/auth/failure?message=…`. Recommendation: kebab-case, as names a user
     sees are.
   - Rack env keys (`omniauth.auth`, `omniauth.error.type`). These stay
     verbatim, as `rack.session` does.

## Changelog

- 2026-12-11: initial draft.
