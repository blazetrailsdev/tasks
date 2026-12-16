---
rfc: "0000-devise-passwordless-gem-port"
title: "@blazetrails/devise-passwordless: port devise-passwordless 1.1.0 (magic-link login)"
status: draft
created: 2026-12-16
updated: 2026-12-16
owner: "@deanmarano"
packages:
  - devise-passwordless
  - devise
  - globalid
  - activesupport
clusters:
  - passwordless-setup
  - passwordless-core
  - passwordless-web
  - passwordless-generators
  - passwordless-tests
related-rfcs:
  - "0273-devise-gem-port"
  - "0309-devise"
---

<!-- Unnumbered until merge: copy this dir to `rfcs/0000-your-slug`, keep `rfc:`
     as 0000-your-slug and the H1 below number-free. `scripts/finalize-rfc.mjs`
     swaps 0000 for the assigned number at merge. Never use a `draft-` prefix —
     `draft` is a lifecycle status, not a dir prefix (see top-level README). -->

# RFC — `@blazetrails/devise-passwordless`: port devise-passwordless

## Summary

Port devise-passwordless 1.1.0 (`https://github.com/abevoelker/devise-passwordless`,
tag `v1.1.0`, SHA `67f996f1ea60efd26d9594437855e83c5daedc48`, latest release on
2026-12-16) to a new published package, `@blazetrails/devise-passwordless`, at
100% `parity:api` and `parity:test`. The gem adds Devise's
`:magic_link_authenticatable` module: the user enters an email, receives a
signed, expiring login link, and following it signs them in through a Warden
strategy. It sits on `@blazetrails/devise` (the `0273-devise-gem-port` RFC)
and `@blazetrails/globalid`.

## Motivation

Magic-link login is the standard passwordless option for Rails apps on Devise.
Measured on 2026-12-16 from a shallow clone of `v1.1.0`:

| tree                                         | lines | notes                                                      |
| -------------------------------------------- | ----: | ---------------------------------------------------------- |
| `lib/devise/**` (excl. generators)           |   519 | model, strategy, hook, tokenizers, monkeypatch, engine     |
| `lib/generators/devise/passwordless/**`      |   127 | install generator                                          |
| `app/**`                                     |   100 | two controllers, one mailer; no views ship                 |
| `spec/devise/**`                             |   376 | 25 unit specs (RSpec)                                      |
| `spec/generators/**`                         |   698 | 3 specs + expected `devise.rb` templates                   |
| `spec/dummy_app_config/shared_source/all/**` | 1,536 | 19 system specs + the dummy app's models/routes/migrations |

**Prior art.** `grep -rli "passwordless\|magic.link" rfcs/ archive/` finds
nothing. `packages/` has no `devise-passwordless`, and `vendor/sources.ts` has
no `devise-passwordless` source: the gem is not vendored. `globalid` is
vendored and ported (`packages/globalid`), which the
`SignedGlobalIDTokenizer` needs.

## Design

### 1. Vendor anchor, package and enrollment

`devise-passwordless` → `https://github.com/abevoelker/devise-passwordless.git`,
`ref: "v1.1.0"`, package `devise-passwordless`. The gem has no
`lib/devise_passwordless/` directory: it reopens `Devise` under
`lib/devise/**`, so the source's `libPath` is `lib/devise`,
`libEntryFile: "lib/devise/passwordless.rb"`,
`extraLibPaths: ["app/controllers", "app/mailers", "lib/./generators"]`,
`testPath: "spec"` (RSpec; `parity:test` reads RSpec already, as for
`rack-attack` and `chunky-png`).

Because the gem's files share `devise`'s Ruby paths
(`lib/devise/models/magic_link_authenticatable.rb` beside devise's own
`lib/devise/models/*.rb`), the parity config must key this source's files to
`packages/devise-passwordless` and not to `packages/devise`. The setup story
verifies that no devise file is credited from this package (Open question 2).

Runtime dependencies (`devise-passwordless.gemspec`: `devise`, `globalid`):
`@blazetrails/devise`, `@blazetrails/globalid`, and
`@blazetrails/activesupport` for `MessageEncryptor`.

### 2. Upstream layout

```text
lib/devise/passwordless.rb                    44  errors (:12-16), deprecator, secret_key (:22-29), check_filter_parameters (:35)
lib/devise/passwordless/rails.rb              20  Engine: add_module :magic_link_authenticatable (:5-10), log filter check (:13-17)
lib/devise/passwordless/routing.rb            10  Mapper#devise_magic_link
lib/devise/passwordless/login_token.rb        12
lib/devise/passwordless/tokenizers/message_encryptor_tokenizer.rb 66
lib/devise/passwordless/tokenizers/signed_global_id_tokenizer.rb  20
lib/devise/monkeypatch.rb                     83  redefines Devise.add_module (:10-61) and Mapping#routes (:4-8);
                                                  adds Controllers::Helpers#after_magic_link_sent_path_for (:75)
lib/devise/models/magic_link_authenticatable.rb 138  concern (:6), ClassMethods (:69), Devise mattr_accessors (:108-138)
lib/devise/strategies/magic_link_authenticatable.rb 56
lib/devise/hooks/magic_link_authenticatable.rb 10
app/controllers/devise/magic_links_controller.rb 31
app/controllers/devise/passwordless/sessions_controller.rb 53
app/mailers/devise/passwordless/mailer.rb     16
lib/generators/devise/passwordless/install_generator.rb 127
spec/devise/passwordless_spec.rb (7), tokenizers/{message_encryptor,signed_global_id}_tokenizer_spec.rb (10, 8),
spec/generators/install_generator_spec.rb (3),
spec/dummy_app_config/shared_source/all/spec/system/** (19 examples + shared_passwordless_sign_in_examples.rb)
```

### 3. Two reopenings of devise that need a decision

- **`monkeypatch.rb` replaces devise methods.** It redefines
  `Devise.add_module` (adding `:insert_at` and multi-route support) and
  `Devise::Mapping#routes`. In Ruby the later `def` wins for every caller. The
  port assigns the replacement onto `Devise` / `Devise.Mapping.prototype`
  when the package loads, under the Rails names, before the engine's
  `devise_passwordless.routing` initializer calls `add_module`. The upstream
  TODO (`monkeypatch.rb:1-2`) says this should be a devise PR; trails keeps
  devise faithful to 5.0.4 and does not fold it in. (Open question 1.)
- **Conditional definitions in the concern body.**
  `magic_link_authenticatable.rb:15-30` defines `password_required?` /
  `password` only `unless instance_methods.include?(…)`. In a concern the
  check runs at module definition against the module itself, so in practice
  the methods are always defined; the port keeps the guard, spelled as Ruby
  evaluates it, and the include binds through `rbCallSuper` so a
  `:database_authenticatable` model's own methods still win as they do in
  Ruby's ancestor order.

### 4. Tokens, strategy and hook

`MessageEncryptorTokenizer` ports onto `ActiveSupport::MessageEncryptor`
(`packages/activesupport`), `SignedGlobalIDTokenizer` onto `SignedGlobalID`
(`packages/globalid`). The strategy is a `Devise::Strategies::Authenticatable`
subclass registered with `Warden::Strategies.add`, as devise's own strategies
are (`devise-strategies-and-hooks`). Decoding raises the gem's error classes
with the gem's messages.

### 5. Tests

Unit and generator specs port directly. The system specs run against a dummy
app the gem's Rakefile assembles from `shared_source/all` plus a per-Rails
version overlay (`shared_source/{6.1,7.0,7.1,8.0}`); trails ports one app,
from `all` plus the `8.0` overlay, and runs the specs as system tests on
Vitest + Playwright (packages/actionpack/CLAUDE.md, "System testing runs on
Vitest"). Timecop calls become Vitest fake timers or `travel_to`.

## Non-goals

- **The per-version overlays other than 8.0** (`shared_source/{6.1,7.0,7.1}`):
  trails tracks Rails 8.1; permanent rows.
- **Views:** the gem ships none; it reuses devise's `sessions/new` and
  `mailer` layout. Nothing to port.

## Alternatives considered

- **Upstream the monkeypatch into the devise port.** Rejected: the devise port
  mirrors devise 5.0.4, which does not have `:insert_at`; the monkeypatch is
  this gem's code and belongs in its package.
- **devise-passwordless's predecessor gems (`devise-magic_link`, etc.).**
  Unmaintained; not considered further.

## Rollout

1. Setup — `vendor-devise-passwordless-source`, `devise-passwordless-package-setup`
2. Core — `devise-passwordless-monkeypatch`, `devise-passwordless-tokenizers`, `devise-passwordless-model-strategy-and-hook`
3. Web — `devise-passwordless-engine-and-routing`, `devise-passwordless-controllers-and-mailer`
4. Tooling — `devise-passwordless-install-generator`
5. Tests and close — `devise-passwordless-dummy-app`, `devise-passwordless-system-specs`, `devise-passwordless-parity-closeout`

## Verification

`pnpm parity:api --package devise-passwordless` at 100%, and `parity:test`
matching all 47 upstream examples (25 unit, 3 generator, 19 system) less the
non-8.0 overlay rows; no devise file credited from this package.

## Open questions

All resolved on 2026-12-16:

1. **Monkeypatch shape.** Resolved by the operator: the replacement
   `Devise.add_module` and `Devise::Mapping#routes` are assigned onto
   `Devise` / `Devise.Mapping.prototype` under their Rails names when the
   package loads, before the engine's routing initializer runs. They are class
   reopens, not module includes, so no reopenable marker is involved;
   `devise-passwordless-monkeypatch` carries it.
2. **Shared Ruby paths with devise.** Not a policy question: whether
   `parity:api` keys `lib/devise/**` from two sources to two packages is a
   fact `devise-passwordless-package-setup` checks (its acceptance criteria
   require `parity:api --package devise` to be unchanged). If it fails, that
   story teaches the extractor a per-source path prefix.

## Changelog

- 2026-12-16: initial RFC
- 2026-12-16: open questions resolved by the operator
