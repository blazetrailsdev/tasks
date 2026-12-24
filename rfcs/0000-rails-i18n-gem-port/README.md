---
rfc: "0000-rails-i18n-gem-port"
title: "@blazetrails/rails-i18n: port rails-i18n 8.1.2 (123 locales, plural rules, ordinals, transliteration)"
status: draft
created: 2026-12-23
updated: 2026-12-23
owner: "@deanmarano"
packages:
  - rails-i18n
  - ruby-compat
  - i18n
  - pagy
  - devise-i18n
  - vite-plugin-trails
  - trails-tsc
  - parity
clusters:
  - rails-i18n-setup
  - rails-i18n-core
  - rails-i18n-specs
  - rails-i18n-consumers
  - rails-i18n-close
related-rfcs:
  - "0386-devise-i18n-gem-port"
  - "0410-devise-i18n"
  - "0316-i18n"
  - "0332-parity"
  - "0372-pagy"
  - "0286-zeitwerk-native-js-vite-ssr-plugin"
---

<!-- Unnumbered until merge: `scripts/finalize-rfc.mjs` swaps 0000 for the
     assigned number. -->

# RFC — `@blazetrails/rails-i18n`: port the rails-i18n gem

## Summary

Port [rails-i18n](https://github.com/svenfuchs/rails-i18n) 8.1.2 (tag `v8.1.2`,
commit `b49ac83fa703287d36070a1c26118f84a7f0b596`, MIT) to a new published
package, `@blazetrails/rails-i18n`. The gem supplies what Rails leaves out:
translated validation errors, date and number formats and "3 days ago" in 123
locales, plus the plural rules, ordinals and transliteration those languages need.

The locale files are generated from the vendored YAML by a script, so a version
bump is a re-run. The code is small: 665 lines of Ruby in `lib`. The work is
16 stories, about 5,370 estimated hand-written lines. The smallest useful slice
is the first five, about 1,940 lines.

## Motivation

- **trails speaks only English.** The four `en.ts` files
  (`packages/{activesupport,activemodel,activerecord,actionview}/lib/locale/en.ts`)
  are the only framework text, as in Rails. An app in French has to write every
  validation message and date format itself.
- **Without plural rules, trails is wrong rather than untranslated.** With the
  Russian strings loaded but no rule, trails renders "2 дней" and "21 дней". With
  the rule it renders "2 дня" and "21 день" (checked against the built packages).
- **It is widely used.** RubyGems counted 151.5M downloads on 2026-12-23.
- **Two ported packages have a use for it.** pagy looks for it and always fails
  (§ 8). Newer releases of devise-i18n than the one trails vendors require it
  (§ 9).

**The pin.** 8.1.2 was released on 2026-12-04 and is the latest version. Its
runtime dependencies are `i18n >= 0.7, < 2` and `railties >= 8.0.0, < 9`
(`rails-i18n.gemspec:19-20`), which fit the vendored Rails 8.1.4.1 and i18n
1.14.8. The upstream README pairs 8.1.x with Rails 8.1. The whole suite ran
against those two versions on Ruby 3.3.11: 2,310 examples, 0 failures, 1 pending.

| Tree                       |                       Files | Notes                                              |
| -------------------------- | --------------------------: | -------------------------------------------------- |
| `lib/**/*.rb`              |                          14 | 665 lines                                          |
| `rails/locale/*.yml`       |                         123 | about 26,700 lines                                 |
| `rails/locale/iso-639-2/`  |                           6 | not in the published gem, and no glob reaches them |
| `rails/pluralization/*.rb` |                         112 | 102 call `with_locale`; 10 spell out the same hash |
| `rails/ordinals`           |             33 YAML, 5 Ruby | the YAML ones only add a fixed suffix (`3.`, `3e`) |
| `rails/transliteration`    |             16 YAML, 2 Ruby | Ruby for `ru` and `uk`                             |
| `spec/**/*_spec.rb`        | 5 (2,310 examples by RSpec) | pluralization 1,265, translation 983, others 62    |

**Prior art.** No RFC or story mentions the gem. `rfcs/0386-devise-i18n-gem-port`
is the closest precedent: a locale gem whose YAML is converted by a script.

## Design

### 1. Source, package and names

`vendor/sources.ts` gets `rails-i18n` at `ref: "v8.1.2"`,
`libPath: "lib/rails_i18n"`, `libEntryFile: "lib/rails_i18n.rb"`,
`testPath: "spec"`. The gem is not in Rails' `Gemfile.lock`, so this RFC is the
pin's authority.

| Ruby                                       | trails                                      |
| ------------------------------------------ | ------------------------------------------- |
| gem `rails-i18n`                           | `@blazetrails/rails-i18n` (Open question 1) |
| `RailsI18n`                                | `TrailsI18n`                                |
| `lib/rails_i18n/railtie.rb`                | `lib/trails-i18n/trailtie.ts`               |
| `lib/rails_i18n/common_pluralizations/`    | `lib/trails-i18n/common-pluralizations/`    |
| `config.rails_i18n.enabled_modules = [..]` | `config.trailsI18n.enabledModules = [..]`   |
| `rails/{locale,pluralization,…}/`          | `lib/rails/{locale,pluralization,…}/`       |

Identifiers and source paths follow the token table in
`docs/ruby-ts-conventions.md:157-159`. The data directories keep `rails/`, as
devise-i18n's do (`packages/devise-i18n/lib/rails/locales`).

### 2. Locale files are generated

`scripts/generate-rails-i18n-locales.ts` reads `vendor/rails-i18n/v8.1.2/rails`
and writes one `.ts` module per file. It follows
`scripts/generate-devise-i18n-locales.ts`; the parts the two share (YAML tree to
object, `export { locale as "pt-BR" }`, Prettier) move to one module.

- **Output is committed**, as devise-i18n's is. A checkout then works without
  `vendor/`, and a bump shows its translation changes in review.
- **CI detects drift** the way it does for devise-i18n: a test regenerates every
  module and compares it with the committed file, as a step in the job that
  fetches the vendored sources (`.github/workflows/ci.yml:2393-2394`).
- **Two more tests check the data.** Regenerating proves only that the output is
  current. One test imports the 178 modules made from YAML and compares every key and
  value with the parsed source, allowing the one change in § 3 and nothing else. The
  other checks each pluralization module's locale, keys and rule against the vendored
  Ruby file, so they are covered before the pluralization specs are ported.
- **What it covers:** all 129 locale files, the 33 ordinal and 16 transliteration
  YAML files, and the 112 pluralization files. The last are Ruby, but they have
  two shapes. The script matches those two and fails on any other. It writes both as
  a call or a literal over the hand-ported rules, for example:

  ```ts
  import { EastSlavic } from "../../trails-i18n/common-pluralizations/east-slavic.js";

  export const ru: Record<string, unknown> = EastSlavic.withLocale("ru")["ru"];
  ```

- **What it does not:** the 5 ordinal and 2 transliteration files that hold Ruby
  code. Those are ported by hand, and the script lists them by name so that an
  eighth one fails the test.

### 3. Keys and values

**The keys need no renaming.** All four `en.ts` files use the YAML's snake_case
keys, and every interpolation name in the gem is one word (`attribute`, `count`,
`errors`, `message`, `model`, `record`, `time`). No locale has a key outside the
gem's `en.yml`. devise-i18n had to rename some keys; this package does not.

The gem's `en.yml` against the four `en.ts` files, key by key:

| Difference                    | Keys                                                                                                                               |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Only in trails (2)            | `number.nth.ordinals`, `number.nth.ordinalized` (Rails has them in `en.rb`)                                                        |
| Only in the gem (5)           | `datetime.distance_in_words.x_years.{one,other}`, `errors.template.body`, `errors.template.header.{one,other}`; trails reads none  |
| Same key, different text (13) | the `one` form of 10 `distance_in_words` entries and of `too_long`, `too_short`, `wrong_length`: `%{count}` where Rails writes `1` |
| Same (109)                    | everything else                                                                                                                    |

The 13 render the same text, because the `one` form is used only for a count of 1.

**YAML traps**, from a scan of all 123 files:

- **`date.order` holds Symbols** in 120 files and strings in 3. trails compares
  the order with plain `"year"`, `"month"` and `"day"`
  (`packages/actionview/lib/helpers/date-helper.ts:592-600`), so `":year"` would
  raise in `date_select`. The script writes the bare name, as
  `packages/activesupport/lib/locale/en.ts:44` does. There are no other Symbols.
- **Month names start with a null** in all 123 files. It must survive.
- **Unquoted `no`, `yes` and `on`:** none is read as a boolean, as a key or as a
  value. The only booleans are number-format flags.
- **Numbers:** only the three `precision` keys. Separators such as `","` stay
  strings.
- **A string that starts with a colon.** Tatar's `errors.template.body` is `":"`.
  trails takes any string with a leading colon for a Symbol
  (`packages/ruby-compat/lib/symbol.ts:27`), so the lookup returns the **whole
  Tatar table** where Ruby returns `":"`. `is-symbol-refuses-a-lone-colon` fixes it, and
  gives up the empty Symbol `:""`, which is spelled the same way.

ruby-compat's YAML parser and Ruby's agree on every value in all 172 YAML files the gem ships.

### 4. Plural rules

The rules come from the gem, never from `Intl.PluralRules`. The two disagree for
98 of the 110 locales Intl supports, over a sample of 16 counts, and for 35 of them on a non-negative
integer: for 1,000,000 French is `other` here and `many` in
`Intl`; for 2 Hebrew is `other` here and `two` there. The strings are written for
the gem's categories.

- A rule is a function in the translation data at `i18n.plural.rule`, beside
  `keys`. The backend already reads it uncalled and calls it with the count
  (`packages/i18n/lib/backend/pluralization.ts:34,62`).
- **Rules return Symbols**, so `":few"` with its colon. The backend looks that key
  up as it is.
- **Negative counts.** Ruby's `%` takes the divisor's sign and JS's does not. With
  a plain `%`, `-1` in Russian would be `other`, not `many`. The port uses
  `numericModulo` (`packages/ruby-compat/lib/numeric.ts:394`).
- **Fractions.** Most rules answer `other` for 1.5. French answers `one`. Croatian,
  Bosnian and Serbian pluralize by the digits after the point, read from
  `BigDecimal#to_s`: 1.21 is `one`, 0.11 is `other`, 1e-7 is `one`.
- **A count that is not a number** (`nil`, `"1"`) answers `other`. A JS number is
  not an `instanceof rbCNumeric`, so the check is `rbObjIsKindOf(n, rbCNumeric)`.
- **`BigDecimal#%` does not exist in trails.** `numericModulo` raises a `TypeError`
  for one, so `big-decimal-modulo-and-round-mode-check` comes first.

### 5. Which backend gets the plural rules

The initializer includes `I18n::Backend::Pluralization` into the class of the
backend in use at that moment (`lib/rails_i18n/railtie.rb:35-37`). trails does the
same for fallbacks (`packages/trailties/lib/trailties/i18n.ts:170-172`). Checked in
trails: including it into `Simple` after the backend exists takes effect at once,
and it works with `Fallbacks` included before or after it.

`config.i18n.backend` is applied later, when i18n initializes, so the include
always reaches the class that was in place **before** the app's choice. The
`Simple`, `Chain`, subclass and `KeyValue` rows were checked in a Rails 8.1.4.1 app and
against trails' i18n package:

| The app's backend                  | Plural rules                                                            |
| ---------------------------------- | ----------------------------------------------------------------------- |
| none chosen (`Simple`)             | work                                                                    |
| a `Chain` that contains a `Simple` | work, because the inner `Simple` pluralizes                             |
| a subclass of `Simple`             | work, by inheritance                                                    |
| a class of the app's own           | not included; the app includes the module itself                        |
| `KeyValue` alone                   | none, because it cannot store a rule function; chain it with a `Simple` |

The port keeps this, and the README documents the last two rows
(`packages/i18n/lib/backend/key-value.ts:102` raises on a function).

### 6. Loading

- **`enabledModules`** is a `Set`, all four when empty, as upstream.
- **The glob** `{rb,yml}` becomes this file's own extension, as in
  `packages/devise-i18n/lib/trailtie.ts`: `.ts` from source, `.js` from `dist`.
- **Only available locales load**, by exact name: `["fr"]` does not load `fr-CA`.
- **The app wins.** The initializer appends to `I18n.load_path` after the
  framework's `en`. When i18n initializes, the engines' `config/locales` follow,
  then the app's, and the last file to define a key wins
  (`trailties/i18n.ts:94-100`). The gem and devise-i18n share no key in the
  French files compared.
- **The files must be imported in the same step.** Ruby loads a file on the first
  lookup. trails cannot: a lookup with an unimported module on the path raises
  "I18n cannot evaluate …" (`packages/i18n/lib/backend/base.ts:566-571`). Without
  care, installing the gem would break any app initializer that translates
  something. So the initializer awaits `I18n.preloadTranslationFiles(files)`;
  initializers are already awaited (`trailties/lib/initializable.ts:260`).

**Cost**, measured with Node 26 on one development machine, using generated
modules and the real i18n package:

| `availableLocales`   | Import                               | First lookup | Heap   |
| -------------------- | ------------------------------------ | ------------ | ------ |
| `["en", "fr", "ru"]` | 5 ms (3 locale files)                | 5 ms         | 0.4 MB |
| not set              | 170 to 210 ms (284 of the 291 files) | 35 ms        | 8.6 MB |

Upstream pays about 330 ms for the unset case at the first lookup, so the port
keeps the default of loading everything. The README opens by telling the reader to
set `availableLocales`. On disk the modules are about 0.9 MB of JavaScript,
before declarations and source maps, and 110 KB compressed.

### 7. One-bundle targets

A Cloudflare Worker or Lambda bundle has no file system to glob. The build carries the
app's and the engines' `config/locales`, but not files that a trailtie adds to
`I18n.load_path` itself. This package would silently load nothing there, as devise-i18n
does today.

**The build takes the list from `I18n.loadPath()`.** `buildAutoload` already runs the
app's initializers, up to `setup_main_autoloader`
(`packages/trails-tsc/lib/build-autoload.ts:87-91`), which is after every trailtie's. By
then the trailties have pushed their files, already filtered by the app's
`availableLocales`. A scratch app with a trailtie like § 6's showed this: with
`["fr", "ru"]` the path held those two files and with no setting it held all 123, and in
both cases none reached the generated boot table.

- `writeBoot` adds the module files on that path to the boot table, and the Vite plugin
  mounts the same files. The trailtie's own glob then finds them in the bundle.
- No package declares anything, and neither tool names one.
- With `availableLocales` unset, all locales are bundled, as they all load elsewhere.
- The list is the one for the environment the build runs in. An app that sets
  `availableLocales` per environment must build with that environment.

`one-bundle-targets-carry-trailtie-locales` does this for both packages.

### 8. pagy

`Calendar.localizeWithTrailsI18nGem`
(`packages/pagy/lib/classes/calendar/calendar.ts:56-78`) reads
`Gem.loadedSpecs["rails-i18n"]`. RubyGems is not ported and that table is always
empty, so the method always raises. It also builds `.yml` paths, which this package
does not have. The change: find the package the way et-orbi finds tzinfo, through
`createRequire(import.meta.url)` and its `package.json`
(`packages/et-orbi/lib/info.ts:80-86`), and add the module files. The error stays
for an app that has not installed the package, and names the npm package.

### 9. devise-i18n

The version trails vendors, 1.12.1, does **not** depend on rails-i18n, so the
port is faithful to its pin. The pin is out of date. RFC 0386 called 1.12.1 the
latest, but the project had moved to `github.com/devise-i18n/devise-i18n`, where
1.16.1 (commit `5f0b37f6170088443b49bac1e7e07af1aed9784a`) was released on
2026-09-14. That version requires `rails-i18n` and `devise >= 5.0.0`; trails ports
devise 5.0.4. The dependency arrived in 1.13.0, and 1.15.0 began loading it at
boot because plurals were broken in languages such as Japanese. The change is
therefore a version bump, not an added dependency (Open question 3).

### 10. Tests

All five spec files are ported under their upstream names, 2,310 examples.

- The i18n-spec matchers are already in `@blazetrails/vitest-matchers/i18n-spec`.
  The gem's own two matchers are ported as test support.
- `locale_files_spec.rb` has one `pending` example, "a locale file should have a
  corresponding pluralization file". RSpec runs it and expects a failure, so it
  ports as `it.fails`. It fails for 12 locales, `sq` and `hy` among them.
- That spec counts `iso-639-2/hsb.yml` as Upper Sorbian's locale file. So the six
  `iso-639-2` files are generated too, and left out of the published package.
- `rails/test/lib/check_locales.rb` is ported as support for that spec.
- **`parity:test` cannot read these specs yet.** Run on the gem, its extractor finds
  200 cases of 1,342: it misses the shared examples, every `it { should … }` and most
  number loops. `test-compare-reads-the-rails-i18n-specs` fixes that before the three
  affected specs are ported, or a green gate would prove little. The slice does not wait for it.
- trails-only tests cover what upstream does not: negative and `BigDecimal` counts,
  and booted apps for § 5 and § 6.

## Non-goals

- **Upstream's maintenance tools:** `Rakefile`, `locales.thor`,
  `rails/test/structure.rb`, `rails/test/lib/{key_structure,normalize}.rb`,
  `rails/rails/**`, `config/i18n-tasks.yml` and `bin/`. They edit and check the
  YAML, which trails does not own. They are outside `lib`, so they need no parity
  row.
- **Correcting translations.** A wrong or missing string is fixed upstream and
  arrives with a bump. Russian, for example, lacks `datetime.relative`, so
  `relativeTimeInWords` reports a missing translation, as in Rails.
- **Adding the 12 missing plural rules.** Those locales use the default rule, as
  upstream.
- **Loading locales on demand.** `I18n.translate` stays synchronous
  (`packages/i18n/CLAUDE.md`).

## Alternatives considered

- **Ship the YAML and parse it at boot.** No generated code, but slower, and it
  needs a file reader registered before the first lookup. trails' other locale
  packages ship modules.
- **Generate at build time and do not commit.** tzinfo's data does this. It solves
  the size question, but the source tests, which run without `vendor/`, would
  have no locales, and a bump would not show what changed.
- **`Intl.PluralRules`, or CLDR data from npm.** Rejected in § 4.
- **Hand-port the locales.** About 31,000 lines, repeated at each bump.

## Rollout

| Phase | Story                                           | Scope                                           | est-loc |            Examples |
| ----: | ----------------------------------------------- | ----------------------------------------------- | ------: | ------------------: |
|     1 | `big-decimal-modulo-and-round-mode-check` ★     | ruby-compat: § 4                                |     140 |                   — |
|     1 | `rails-i18n-package-setup` ★                    | Vendor pin, package, `enabledModules`           |     300 |                   — |
|     1 | `is-symbol-refuses-a-lone-colon`                | ruby-compat: § 3                                |     100 |                   — |
|     2 | `test-compare-reads-the-rails-i18n-specs`       | parity: § 10                                    |     250 |                   — |
|     2 | `rails-i18n-pluralization-rules` ★              | All 19 rules                                    |     600 |                   — |
|     3 | `rails-i18n-locale-generator` ★                 | Script, CI check, generated files               |     450 |                   — |
|     4 | `rails-i18n-trailtie` ★                         | Loading, plural backend, boot tests             |     450 |                   — |
|     4 | `rails-i18n-pluralization-specs-shared-rules`   | Shared examples and the languages that use them |     420 | 1,265 with the next |
|     4 | `rails-i18n-locale-specs`                       | Two spec files, two matchers                    |     350 |                 987 |
|     4 | `pagy-localizes-through-the-rails-i18n-package` | pagy: § 8                                       |     120 |                   — |
|     5 | `rails-i18n-ordinals`                           | 5 Ruby ordinal files and their spec             |     220 |                   4 |
|     5 | `rails-i18n-transliteration`                    | Russian, Ukrainian and their spec               |     620 |                  54 |
|     5 | `rails-i18n-pluralization-specs-own-rules`      | Languages with their own examples               |     450 |             (above) |
|     5 | `devise-i18n-1-16-1-requires-rails-i18n`        | devise-i18n: § 9                                |     500 |                   — |
|     5 | `one-bundle-targets-carry-trailtie-locales`     | vite-plugin-trails: § 7                         |     250 |                   — |
|     6 | `rails-i18n-parity-closeout`                    | README, final parity                            |     150 |                   — |

★ is the smallest useful slice, 5 stories and about 1,940 lines. An app with
`availableLocales: ["en", "fr", "ru"]` then gets translated validation errors,
dates, numbers and `distanceOfTimeInWords`, with Russian plurals right for 1, 2, 5,
11 and 21. The slice needs no ordinals and no transliteration.

`test-compare-reads-the-rails-i18n-specs` also waits for
`test-compare-counts-undescribed-rspec-examples` in RFC 0332, a backlog RFC, so that one
has to be started by hand. The slice does not depend on either.

The estimates count tests and leave out generated files: about 31,000 lines for the
123 locales and 3,000 for the rest.

**Every file in `lib`:** `rails-i18n.rb` and `rails_i18n.rb` are in
`rails-i18n-package-setup`; the nine `common_pluralizations/*.rb` and
`pluralization.rb` in `rails-i18n-pluralization-rules`; `railtie.rb` in
`rails-i18n-trailtie`; `transliteration.rb` in `rails-i18n-transliteration`.

## Verification

- `pnpm parity:api --package rails-i18n` at 100%, with no `unportedFiles` row.
- `pnpm parity:test --package rails-i18n` matches 1,342 of 1,342 cases, and the port
  runs 2,310 examples.
- All 178 modules made from YAML equal their source, with `date.order` as the only
  change. The 112 pluralization modules have the locale, keys and rule their source names.
- These come from a real Rails 8.1.4.1 app. A scratch check got the same text from
  trails' built packages with the generated French and Russian modules, and with a
  stand-in Russian rule for the last row:

| Call                                                                            | Expected                                                   |
| ------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| `distanceOfTimeInWords(0, s, { locale: "ru" })` for 60, 120, 300, 660 and 1,260 | "1 минута", "2 минуты", "5 минут", "11 минут", "21 минута" |
| `numberToCurrency(-1234.5, { locale: "fr" })`                                   | "-1 234,50 €"                                              |
| `numberToHumanSize(12345678, { locale: "ru" })`                                 | "11,8 МБ"                                                  |
| a two-character minimum on an empty `name`, in `fr`                             | "Name est trop court (au moins 2 caractères)"              |
| `parameterize("Привет мир")` in `ru`                                            | "privet-mir"                                               |

## Open questions

1. **What is the package called?** Recommended: `@blazetrails/rails-i18n`, with
   `TrailsI18n` in code. Packages that port a gem with "rails" in its name keep
   it when it is part of the gem's identity (`rails-email-validator`,
   `omniauth-rails-csrf-protection`), and pagy already uses exactly this split.
   The alternative, `@blazetrails/trails-i18n`, applies the token table to the
   package too, but is easy to confuse with `@blazetrails/i18n`.
2. **How do about 34,000 generated lines pass the size ceiling?** Recommended: exempt
   `packages/*/lib/rails/**` from the size count in trails'
   `docs/parity-gates.md` § Size, only where a CI test regenerates the files.
   Nobody can usefully review them by hand, and the test proves them equal to the
   source. The alternative is batches of locales: more than 30 PRs, each needing
   the generator's test to accept a partial tree. devise-i18n's 13,000 generated
   lines shipped in one PR (trails#11728) by the operator's one-time decision.
   `rails-i18n-locale-generator` waits for this answer.
3. **Should this RFC carry the devise-i18n bump to 1.16.1?** Recommended: yes, as its
   own story outside the slice. The alternative is the package's backlog, RFC 0410.
   Leaving devise-i18n at 1.12.1 breaks nothing.
4. **Should this RFC carry the one-bundle fix (§ 7)?** Recommended: yes. Without it an
   app on Cloudflare Workers gets English and no error. It is outside the slice,
   and it also fixes devise-i18n. The alternative is `0379-vite-plugin-trails`.

## Changelog

- 2026-12-23: initial RFC
- 2026-12-23: self-review added `test-compare-reads-the-rails-i18n-specs`
- 2026-12-23: review: picked the one-bundle mechanism, bounded the data checks and the
  lone-colon story, and made the parity story depend on RFC 0332's
