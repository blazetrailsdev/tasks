---
rfc: "0000-devise-i18n-gem-port"
title: "@blazetrails/devise-i18n: port devise-i18n 1.12.1 (devise locales and translated views)"
status: draft
created: 2026-12-16
updated: 2026-12-16
owner: "@deanmarano"
packages:
  - devise-i18n
  - devise
  - i18n
  - vitest-matchers
clusters:
  - devise-i18n-setup
  - devise-i18n-locales
  - devise-i18n-views
  - devise-i18n-generators
  - devise-i18n-tests
related-rfcs:
  - "0273-devise-gem-port"
  - "0309-devise"
  - "0316-i18n"
---

<!-- Unnumbered until merge: copy this dir to `rfcs/0000-your-slug`, keep `rfc:`
     as 0000-your-slug and the H1 below number-free. `scripts/finalize-rfc.mjs`
     swaps 0000 for the assigned number at merge. Never use a `draft-` prefix —
     `draft` is a lifecycle status, not a dir prefix (see top-level README). -->

# RFC — `@blazetrails/devise-i18n`: port devise-i18n

## Summary

Port devise-i18n 1.12.1 (`https://github.com/tigrish/devise-i18n`, tag
`v1.12.1`, SHA `f2713666732f5fb86bf4aa716c9a6c2b27828ca5`, latest release on
2026-12-16) to a new published package, `@blazetrails/devise-i18n`, at 100%
`parity:api` and `parity:test`. The gem ships devise's strings in 72 locales and
a set of devise views rewritten to read every label through `t(...)`, plus
generators that copy either into an app. It sits on `@blazetrails/devise`
(the `0273-devise-gem-port` RFC) and `@blazetrails/i18n`.

devise-i18n-views (`mcasimir/devise-i18n-views`) is obsolete: its code and
translations were merged into devise-i18n (`CHANGELOG.md:190`), so it is not
ported and gets no RFC.

## Motivation

The devise port ships English only (`packages/devise/lib/config/locales/en.ts`),
and its views hard-code English labels where devise does. A trails app serving
any other locale needs this gem. Measured on 2026-12-16 from a shallow clone of
`v1.12.1`:

| tree                                                 | size | notes                                                                |
| ---------------------------------------------------- | ---: | -------------------------------------------------------------------- |
| `lib/**/*.rb`                                        |  162 | railtie/engine (35), view helper (11), two generators (115)          |
| `rails/locales/*.yml`                                |   72 | `en.yml` is 147 lines                                                |
| `app/views/devise/**/*.html.erb`                     |   14 | same 14 paths as devise's own views                                  |
| `lib/generators/devise/templates/simple_form_for/**` |    7 | simple_form variants                                                 |
| `spec/**`                                            |  341 | 3 spec files; `locale_files_spec.rb` generates 2 examples per locale |

**Prior art.** `grep -rli "devise.i18n" rfcs/ archive/` finds nothing; the
i18n RFCs (`0074-i18n-parity`, `0245-i18n-test-parity-100`,
`0257-i18n-surfaced-deviations`, `0316-i18n`) concern the `i18n` gem itself.
The devise port's `devise-locale-loads-through-engine-config-locales-path`
(done) settled how an engine's locale module loads, which this RFC reuses. No
`packages/devise-i18n`; `vendor/sources.ts` has no `devise-i18n` source, so the
gem is not vendored.

## Design

### 1. Vendor anchor, package and enrollment

`devise-i18n` → `https://github.com/tigrish/devise-i18n.git`, `ref: "v1.12.1"`,
package `devise-i18n`, `libPath: "lib/devise-i18n"`,
`libEntryFile: "lib/devise-i18n.rb"`, `extraLibPaths: ["lib/./generators"]`,
`testPath: "spec"` (RSpec). Runtime dependency (`devise-i18n.gemspec`:
`devise >= 4.9.0`): `@blazetrails/devise`; `@blazetrails/i18n` for the load
path.

### 2. Upstream layout

```text
lib/devise-i18n.rb                          1
lib/devise-i18n/railtie.rb                 35  DeviseI18n::Engine (:4-12, isolate_namespace, on_load helper ViewHelpers),
                                               DeviseI18n::Railtie (:14-34: initializer 'devise-i18n' (:15-21),
                                               self.add (:25-28), self.pattern_from (:30-33))
lib/devise-i18n/view_helpers.rb            11  devise_i18n_fix_model_name_case (:4-9)
lib/generators/devise/i18n/locale_generator.rb  10  Devise::I18n::LocaleGenerator
lib/generators/devise/i18n/views_generator.rb  105  Shared/FormFor/SimpleFormFor/MailerViews/Views generators
rails/locales/*.yml                     72 files
app/views/devise/**                     14 ERB views
spec/locale_files_spec.rb (2 × 72 generated examples), locale_loading_spec.rb (3), views_spec.rb (4 + per-view × per-locale)
spec/support/{fake_app,devise_i18n_views_app}.rb
```

### 3. Locales

The `devise-i18n` initializer adds `rails/locales/{<available_locales>}.yml`
(or `*`) to `I18n.load_path` (`railtie.rb:15-28`): only the locales an app
declares are loaded. trails keeps that filter. The locale files ship in the
format the devise port settled on, `.ts` modules loaded by the awaited boot
step (devise's `en.ts`, and `devise-locale-loads-through-engine-config-locales-path`),
under `rails/locales/<locale>.ts` so the glob keeps its shape with the
extension changed. Locale file names keep their locale codes (`pt-BR`,
`zh-YUE`): a locale code is data, not a name. (Open question 1.)

### 4. Views

The 14 views port to `.html.tse` beside devise's, kebab-cased as
`packages/devise/app/views/devise/**` are. Shipping them in the gem's
`app/views` puts them ahead of devise's in the engine view paths, which is how
devise-i18n replaces devise's views at render time; the port keeps that order.
`DeviseI18n::ViewHelpers` is added with `helper` in `on_load(:action_controller)`.

## Non-goals

- **devise-i18n-views:** obsolete, merged into this gem.
- **simple_form templates** (`lib/generators/devise/templates/simple_form_for/**`)
  and `SimpleFormForGenerator`: simple_form is not ported. Permanent rows
  (Open question 2).
- **localeapp / appraisal tooling** in the gem's dev setup.

## Alternatives considered

- **Fold the locales into `@blazetrails/devise`.** Rejected: separate gem,
  separate version, and apps opt in by installing it.
- **Ship YAML verbatim.** Faithful to the bytes but not to how trails engines
  load locales today (Open question 1).

## Rollout

1. Setup — `vendor-devise-i18n-source`, `devise-i18n-package-setup`
2. Core — `devise-i18n-railtie-and-locales`, `devise-i18n-engine-views-and-helper`
3. Tooling — `devise-i18n-generators`
4. Tests and close — `devise-i18n-specs`, `devise-i18n-views-spec-omniauth-arm`, `devise-i18n-parity-closeout`

## Verification

`pnpm parity:api --package devise-i18n` at 100%; `parity:test` matching all
`locale_loading_spec` and `views_spec` examples, and the 141 generated (2 per locale, less the 3 locales `IGNORED_AS_VALID_LOCALES` excludes from the validity example, `spec/locale_files_spec.rb:3-7`)
`locale_files_spec` examples; every one of the 72 locales loads and is a
subset of `en`.

## Open questions

All resolved by the operator on 2026-12-16:

1. **Locale format.** `.ts` modules, generated from the YAML by a script,
   loaded through the same path as devise's `en.ts`.
   `devise-i18n-railtie-and-locales` carries it.
2. **simple_form.** Permanent unported-files rows for
   `lib/generators/devise/templates/simple_form_for/**` and
   `SimpleFormForGenerator`, reopened only if simple_form is ever ported.
3. **i18n-spec matchers.** `'a valid locale file'` and `be_a_subset_of` are
   ported into `@blazetrails/vitest-matchers`, so other locale-shipping
   packages (devise_invitable, devise-security) can use them.
4. **OmniAuth in the fake app.** The fake app omits `OmniAuth::Builder` for
   now. The OmniAuth-dependent arm of `views_spec.rb` is its own story,
   `devise-i18n-views-spec-omniauth-arm`, which waits on devise's
   `devise-omniauth`; the close-out does not wait for it.

## Changelog

- 2026-12-16: initial RFC
- 2026-12-16: open questions resolved by the operator
