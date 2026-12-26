---
rfc: "0283-pagy-kaminari-port"
title: "@blazetrails/kaminari and @blazetrails/pagy: port the two pagination gems"
status: active
created: 2026-12-08
updated: 2026-12-26
owner: "@deanmarano"
packages:
  - kaminari
  - pagy
  - activerecord
  - actionview
  - actionpack
  - trailties
  - inertia
  - activesupport
  - i18n
  - rack
  - vite-trails
clusters:
  - km-core
  - km-views
  - pg-core
  - pg-paginators
  - pg-helpers
  - pg-tooling
  - pg-integration
related-rfcs:
  - "0282-inertia-rails-port"
  - "0262-campfire-port"
---

# RFC 0283 — Port the Kaminari and Pagy pagination gems

## Summary

Port the two most-used Rails pagination gems as published packages, file for
file and test for test:

- **Kaminari 1.3.3** (`https://github.com/kaminari/kaminari`, tag `v1.3.3`)
  as `@blazetrails/kaminari`. It covers the `kaminari-core`,
  `kaminari-activerecord` and `kaminari-actionview` gems.
- **Pagy 43.8.9** (`https://github.com/ddnexus/pagy`, tag `43.8.9`, the
  latest release) as `@blazetrails/pagy`, plus its browser client.

```ts
// Kaminari
const users = await User.order("name").page(params.page).per(25);
// <%= paginate(users) %>  in a .tse view

// Pagy
const [pagy, records] = await this.pagy("offset", Product.where({ active: true }));
// <%== pagy.seriesNav() %>
```

## Motivation

- **Operator direction.** Rails apps paginate with Kaminari or Pagy; very few
  hand-roll it. Developers porting an app to trails, and the generators of
  other ported gems, expect one of them to exist.
- **Inertia needs them.** RFC 0282 ports `InertiaRails::ScrollMetadata`'s
  `KaminariAdapter` and `PagyAdapter` against small test fixtures, because
  neither gem was ported (0282 §8). This RFC lets those adapters run against
  the real packages (`inertia-scroll-metadata-real-pagination`).
- **The only port so far is narrow.** `geared-pagination` (RFC 0262) exists
  because Campfire uses it. It is cursor/"gear"-based and has no view helpers,
  so it does not stand in for either gem.
- **The dependencies are met.** Kaminari needs activerecord, actionview and
  railties. Pagy's runtime dependencies are `json`, `uri` and `yaml`
  (`gem/pagy.gemspec`). Its keyset adapter uses activerecord and its
  controller method reads a Rack request. All are ported.
- **No prior art.** `grep -rli 'kaminari\|pagy' rfcs` (2026-12-08) finds only
  the inertia RFC's out-of-scope note and unrelated mentions.

## Design

### 1. Packages, vendor anchors and enrollment

Two packages, following `packages/geared-pagination` (RFC 0262): published,
`type: module`, enrolled in `parity:api` and `parity:test` from their first
story. Neither gem is in `vendor/rails/v8.0.5.2/Gemfile.lock`. Each
`vendor/sources.ts` comment cites this RFC as the pin's authority, as warden's
cites RFC 0220.

**`@blazetrails/kaminari`.** One npm package for the three gems; the split
exists in Ruby only so apps can drop ActiveRecord or ActionView, and in trails
both are always present. One `vendor/sources.ts` entry:

- `libPath: "kaminari-core/lib/kaminari"`
- `libEntryFile: "kaminari-core/lib/kaminari/core.rb"`
- `extraLibPaths: ["kaminari-activerecord/lib/kaminari", "kaminari-actionview/lib/kaminari", "kaminari-core/lib/generators/kaminari", "kaminari-core/app/views/kaminari"]`
- `kaminari-core/config/locales/kaminari.yml` is vendored with the source and
  shipped as `packages/kaminari/config/locales/kaminari.yml` (§2)
- `testPath: "kaminari-core/test"` (all tests, including the AR ones, live there)

The suite is test-unit style (`sub_test_case` / `test`), which `parity:test`
reads as `describe` / `it`. Depends on `@blazetrails/activerecord`,
`@blazetrails/actionview`, `@blazetrails/actionpack`,
`@blazetrails/activesupport`, `@blazetrails/ruby-compat`.

**`@blazetrails/pagy`.** One vendor entry:

- `libPath: "gem/lib/pagy"`, `libEntryFile: "gem/lib/pagy.rb"`
- `extraLibPaths: ["gem/locales", "gem/javascripts", "gem/stylesheets", "gem/config", "src"]`
- `testPath: "test/unit"`, `extraTestPaths: ["test/api"]`

`extraTestPaths` does not exist yet: `testPath` is one string and there is no
exclusion field, so `testPath: "test"` would pull in `test/e2e` (§5). The
field mirrors `extraLibPaths` (each path is read as another suite root,
names merged) and is added to `vendor/sources.ts` and the `parity:test`
extractor by `pagy-vendor-and-package` (~80 LOC of tooling, in its
`est-loc`).

Depends on `@blazetrails/activesupport` and `@blazetrails/ruby-compat`.
`@blazetrails/activerecord` and `@blazetrails/actionpack` are optional peers,
loaded by the keyset adapter and `Pagy::Method`. The Ruby class `Pagy` keeps
its constant path (`Pagy.Offset`, `Pagy.Keyset`, `Pagy.I18n`). Its
`autoload` table (`pagy.rb:21-34`) becomes plain ES imports behind the same
constant names (root CLAUDE.md § "Call-time constant resolution": a plain
import is the default, and `autoload` is a load-time optimisation). Only the
optional peers are reached through `import()`.

### 2. Kaminari

- **Model layer** (`models/{page_scope_methods,configuration_methods,array_extension}.rb`,
  `kaminari-activerecord/**`). `page` is a scope defined on every model at
  `ActiveRecord::Base` inheritance (`active_record_extension.rb`); in trails
  it is installed through the activerecord `inherited` hook as the Ruby
  version does. `per`, `padding`, `total_count`, `total_pages`,
  `current_page`, `without_count`, `max_paginates_per` and the
  `paginates_per` class macro port with their names camelCased.
  The count-dependent readers are async because they run a query:
  `total_count`, `total_pages`, `last_page?`, `out_of_range?`, `next_page`,
  `prev_page` and `paginated?` (`page_scope_methods.rb:37-97`). The chainable
  ones (`page`, `per`, `padding`, `without_count`) and `current_page`,
  `first_page?`, `limit_value` stay sync. See Open question 2.
  `Kaminari.paginate_array` wraps an array in `PaginatableArray`.
- **View layer** (`helpers/{tags,paginator,helper_methods}.rb`,
  `actionview/action_view_extension.rb`). `paginate`, `link_to_next_page`,
  `link_to_prev_page`, `page_entries_info`, `rel_next_prev_link_tags`,
  `path_to_next_page` and friends become ActionView helpers. The paginator
  renders the `app/views/kaminari/_*.html.erb` partials, ported to
  `_*.html.tse`, so apps override them by dropping a partial in
  `app/views/kaminari/`, exactly as in Rails. Themes resolve the same way
  (`app/views/kaminari/<theme>/`).
- **Locale strings.** `kaminari-core/config/locales/kaminari.yml` holds the
  `views.pagination.*` and `helpers.page_entries_info.*` strings that the
  partials and `page_entries_info` translate. It is owned by
  `kaminari-view-helpers`. As Rails' engine does for every engine's
  `config/locales`, the `Kaminari::Engine` port appends the package's
  `config/locales/*.yml` to `I18n.load_path` in an `i18n.railtie`-ordered
  initializer, so app locale files loaded later override it.
- **Config and generators.** `Kaminari.configure` / `Kaminari.config`, the
  `kaminari:config` generator (writes `config/initializers/kaminari_config.ts`)
  and `kaminari:views` (copies the `.tse` partials, or downloads a theme from
  `amatsuda/kaminari_themes` exactly as `views_generator.rb:130-160` does; the
  test stubs the network as upstream's does).
- **Test app.** `test/fake_app` (routes, `User`/`Book`/`Address` models,
  views) ports to `packages/kaminari/test/fake-app`, owned by the vendor story.

### 3. Pagy

Pagy 43 is framework-agnostic: it renders HTML strings and reads params from
a Rack request, so most of it ports without touching actionview.

- **Core** (`pagy.rb`, `classes/{exceptions,request}.rb`,
  `modules/abilities/*`, `modules/b64.rb`, `toolbox/helpers/loaders.rb`,
  `deprecated.rb`, `next.rb`). `deprecated.rb` is the default and `next.rb` is
  selected by `PAGY_NEXT=true`, as upstream's last line chooses.
- **Paginators.** `Pagy::Method` (`toolbox/paginators/method.rb`) mixes
  `pagy(:offset | :countless | :countish | :keyset | :keynav_js | :calendar, collection, **options)`
  into controllers; it registers through an actionpack `on_load` hook.
  - Offset family: `classes/offset/*`, `paginators/{offset,countless,countish}.rb`.
  - Keyset family: `classes/keyset/{keyset,keynav}.rb`, the ActiveRecord
    adapter and `paginators/{keyset,keynav_js}.rb`. Keyset cursors are
    built with arel, which trails has.
  - Calendar: `classes/calendar/*` and its paginator, on activesupport's
    `TimeWithZone` (`beginning_of_week` etc.).
  - Search is not ported (§5).
- **Helpers** (`toolbox/helpers/**`): `series_nav`, `series_nav_js`,
  `input_nav_js`, `limit_tag_js`, `info_tag`, `anchor_tags`, `page_url`,
  `urls_hash`, `data_hash`, `headers_hash`, the `support/*` builders and the
  `bootstrap/` and `bulma/` styles. They return HTML strings; in a `.tse`
  view they are marked `html_safe` as upstream does.
- **I18n** (`modules/i18n/**`, `gem/locales/*.yml`, 40 locales). Pagy ships
  its own tiny I18n with plural rules (`p11n/*`), not the `i18n` gem. It
  ports as is; the YAML files are vendored byte for byte and loaded with the
  existing YAML loader. The `:i18n` option that delegates to the `i18n`
  gem uses `@blazetrails/i18n`.
- **Browser client.** `src/pagy.ts` (254 lines) is already TypeScript. It is
  exported unmodified as `@blazetrails/pagy/client` (plus `pagy.d.ts`) for
  vite-trails to bundle. The prebuilt `pagy.js`/`pagy.min.js`/`pagy.mjs` are
  served from the package for apps without a bundler, with the two
  stylesheets. `wand.js` and
  `ai_widget.js` (dev-only demo widgets) are shipped too, because
  `Pagy.dev_tools` inlines them and `configurable_test` covers it.
- **Console and sync task** (`lib/pagy/console.rb`, the loader, and
  `modules/console.rb`; `tasks/sync.rb`). `Pagy::Console` ports for
  `trails console`. The sync task copies the JS client and the
  `gem/stylesheets/{pagy,pagy-tailwind}.css` files into the app, and ports as
  a trails task.
- **CLI** (`cli.rb`). Every `pagy` command (`clone`, `run`, the showcase
  launcher) works on the demo apps in `gem/apps` through `PagyApps::INDEX`.
  `clone` copies a demo app, so with no apps there is nothing to clone. The
  whole CLI is out (§5).
- **Initializer template** (`gem/config/pagy.rb`). Apps copy it to
  `config/initializers/pagy.rb`; it ports as a TS template
  (`config/initializers/pagy.ts`) shipped in the package, owned by
  `pagy-vendor-and-package`.

### 4. File and test map

All counts are from the pinned tags. Kaminari: 331 `test` blocks in 14
files under `kaminari-core/test`. Pagy: 551 `it` examples in 80 files under
`test/unit` and `test/api`. Each test file has exactly one owning story.

| Kaminari files                                                                                                                                           |      Lines |   Tests | Story                                       |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------: | ------: | ------------------------------------------- |
| `core.rb`, `config.rb`, `exceptions.rb`, `engine.rb`, `railtie.rb`, version files, `test/fake_app/**`, `test/test_helper.rb`; `config/config_test.rb`    | ~250 + app |      14 | `kaminari-vendor-and-package`               |
| `models/{page_scope_methods,configuration_methods,array_extension}.rb`; `models/array_test.rb`, `models/configuration_methods_test.rb`                   |       ~300 |      60 | `kaminari-models`                           |
| `kaminari-activerecord/**`; `active_record/{active_record_relation_methods,paginable_without_count,inherited}_test.rb`                                   |        230 |      41 | `kaminari-activerecord`                     |
| `active_record/scopes_test.rb`                                                                                                                           |          — |      79 | `kaminari-activerecord-scopes-test`         |
| `helpers/{tags,paginator,helper_methods}.rb`, `actionview/**`, `app/views/kaminari/*.html.erb` → `.tse`; `helpers/{tags,paginator_tags,helpers}_test.rb` |       ~690 |      35 | `kaminari-view-helpers`                     |
| `helpers/action_view_extension_test.rb` `:1-376` / `:377-822`                                                                                            |          — | 39 / 51 | `kaminari-action-view-extension-test-{1,2}` |
| `generators/kaminari/**`; `generators/views_generator_test.rb`, `requests/{navigation,request_format}_test.rb`                                           |       ~200 |      12 | `kaminari-generators-and-requests`          |

| Pagy files                                                                                                                                                                                                                                                                                                                       |          Lines | Tests | Story                        |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------: | ----: | ---------------------------- |
| `pagy.rb`, `classes/exceptions.rb`, `abilities/configurable.rb`, `helpers/loaders.rb`, `deprecated.rb`, `next.rb`, `gem/config/pagy.rb`; test support (`test/test_helper.rb`, `test/unit/test_helper.rb`, `test/unit/helpers/{models,test_case,url_assertions}.rb`); `extraTestPaths` tooling; `exceptions_test`, `loaders_test` | ~450 + support |    10 | `pagy-vendor-and-package`    |
| `classes/request.rb`, `abilities/{linkable,countable}.rb`, `modules/b64.rb`; `request_test`, `linkable_test`, `countable_test`, `b64_test`, `pagy_test` (asserts `Linkable`)                                                                                                                                                     |           ~250 |    63 | `pagy-request-and-abilities` |
| `classes/offset/{offset,countless,countish}.rb`, `abilities/{rangeable,shiftable}.rb`, `paginators/{method,offset,countless,countish}.rb`, `test/unit/mocks/app.rb`; their class and paginator tests, `rangeable_test`, `shiftable_test`                                                                                         |           ~330 |    56 | `pagy-offset`                |
| `classes/offset/search.rb`, `modules/searcher.rb`, the five search paginators, `test/unit/mocks/{elasticsearch_rails,meilisearch,rails_active_search,searchkick,typesense_rails}.rb`; their tests, `searcher_test` (not ported, §5)                                                                                              |           ~310 |    42 | `pagy-search-paginators`     |
| `classes/keyset/keyset.rb`, `adapters/{active_record,sequel}.rb`, `paginators/keyset.rb`; `keyset_test`, adapter tests, `paginators/keyset_test`                                                                                                                                                                                 |           ~270 |    48 | `pagy-keyset`                |
| `classes/keyset/keynav.rb`, `paginators/keynav_js.rb`; `keynav_test`, `paginators/keynav_test`                                                                                                                                                                                                                                   |           ~160 |    39 | `pagy-keynav`                |
| `classes/calendar/**`, `paginators/calendar.rb` and their tests                                                                                                                                                                                                                                                                  |           ~430 |    60 | `pagy-calendar`              |
| `modules/i18n/**`, `gem/locales/*.yml` and their tests                                                                                                                                                                                                                                                                           |    ~250 + YAML |    46 | `pagy-i18n`                  |
| `helpers/{page_url,urls_hash,data_hash,headers_hash}.rb`, `support/a_lambda.rb` and their tests                                                                                                                                                                                                                                  |           ~180 |    38 | `pagy-url-and-data-helpers`  |
| `helpers/{anchor_tags,series_nav,series_nav_js,input_nav_js,limit_tag_js,info_tag}.rb`, the rest of `support/*` and their tests                                                                                                                                                                                                  |           ~300 |    55 | `pagy-nav-helpers`           |
| `helpers/{bootstrap,bulma}/**` and their tests                                                                                                                                                                                                                                                                                   |           ~200 |    22 | `pagy-styled-nav-helpers`    |
| `src/pagy.ts`, `javascripts/pagy.{js,min.js,mjs,d.ts}`, `gem/stylesheets/*.css`; `version_test` (5 run, 6 `PERMANENT-SKIP:`, §5)                                                                                                                                                                                                 |      254 + CSS |    11 | `pagy-js-client`             |
| `lib/pagy/console.rb`, `modules/console.rb`, `tasks/sync.rb`; `console_test`, `console_examples_test`, `sync_test`; `cli_test` (all 13 `PERMANENT-SKIP:`, §5)                                                                                                                                                                    |            ~90 |    24 | `pagy-console-and-sync`      |
| (no lib) `api/{current,next}_test`, `configurable_test`, `paginators/method_test`                                                                                                                                                                                                                                                |              — |    37 | `pagy-cross-cutting-tests`   |

Sums: Kaminari 14+60+41+79+35+39+51+12 = 331. Pagy
10+63+56+42+48+39+60+46+38+55+22+11+24+37 = 551.

A test file goes to the earliest story that has every class it reaches, not
to the story that owns the file it is named after. The four files that reach
across the whole gem — `api/{current,next}_test` (Offset, Countless,
Keynav over the `Pet` AR model, Request), `configurable_test` (`Pagy.sync`,
the `:i18n` delegation, `info_tag`) and `method_test` (`pagy(:keyset)`,
`pagy(:calendar)`) — go to the closing story `pagy-cross-cutting-tests`.

`mocks/app.rb` requires the `groupdate` gem for its calendar
`group_by_period` counts (`mocks/app.rb:4,54`). groupdate is not ported;
`pagy-offset` ports the mock with that one method written by hand over the
fixture rows, and notes the deviation in the file.

**Sequencing.** Each package's vendor story comes first.

- Kaminari: `kaminari-models` → `kaminari-activerecord` →
  `kaminari-activerecord-scopes-test`. `kaminari-view-helpers` needs
  `kaminari-models`; the two extension-test stories and
  `kaminari-generators-and-requests` need `kaminari-view-helpers`.
- Pagy core: `pagy-request-and-abilities` → `pagy-offset` →
  (`pagy-search-paginators`, `pagy-keyset` → `pagy-keynav`, `pagy-calendar`).
- Pagy helpers: `pagy-i18n` and `pagy-offset` → `pagy-url-and-data-helpers`
  → `pagy-nav-helpers` → `pagy-styled-nav-helpers`. `pagy-nav-helpers` needs
  `pagy-js-client` for the `data-pagy` contract.
- `pagy-keynav` needs `pagy-nav-helpers` (`paginators/keynav_test` calls
  `info_tag`) and `pagy-js-client`.
- `pagy-console-and-sync` needs `pagy-js-client` (`sync_test` copies
  `pagy.js`).
- `pagy-cross-cutting-tests` needs `pagy-keynav`, `pagy-calendar`,
  `pagy-i18n`, `pagy-nav-helpers` and `pagy-console-and-sync`.

None of these makes a cycle: no story depends on a story that depends on it.

### 5. Scope

**Ported:** everything under Kaminari's `lib/` and `app/` plus
`config/locales/kaminari.yml`, every Pagy file under `gem/lib` except
`cli.rb`, `gem/locales`, `gem/config/pagy.rb`, `gem/stylesheets`,
`gem/javascripts/pagy*` and `src/pagy.ts`,
and every unit/api test, with these exceptions.

**Out, permanent** (receipted `PERMANENT`; their tests are `it.skip` with
`PERMANENT-SKIP:`):

- **Kaminari's Haml and Slim partials** (`app/views/kaminari/*.html.{haml,slim}`)
  and the deprecated `-e haml|slim` arm of `kaminari:views`
  (`views_generator.rb:81`): trails has one template language, `.tse`.
- **Pagy's Sequel keyset adapter** (`adapters/sequel.rb`, `sequel_test.rb`,
  11 tests): there is no Sequel port.
- **Pagy's search integrations** (`classes/offset/search.rb`,
  `modules/searcher.rb`, and the `elasticsearch_rails`, `meilisearch`,
  `rails_active_search`, `searchkick` and `typesense_rails` paginators):
  each paginates through a search gem trails has no port of. Their tests are
  `PERMANENT-SKIP:`, and `pagy-search-paginators` is closed `PERMANENT:`
  (operator, 2026-12-09).
- **Pagy's demo apps** (`gem/apps/*.ru`, `apps/index.rb`) and the whole `pagy` CLI (`cli.rb`), whose every command
  (`clone`, `run`, showcase) operates on those apps. `cli_test`'s 13 tests are
  `PERMANENT-SKIP:`.
- **`version_test`'s repo-file checks.** 6 of its 11 examples read files
  outside the gem library (`docs/retype.yml`, `docs/CHANGELOG.md`,
  `docs/guides/{pagy-next,quick-start}.md`, `.github/ISSUE_TEMPLATE/Code.yml`,
  `apps/*.ru`); they are `PERMANENT-SKIP:`. The `has version`,
  `config/pagy.rb` and three JS-asset examples run, and the port drops the
  load-time `require 'apps/index'`.
- **Pagy's browser e2e suite** (`test/e2e`, Cypress-style against the demo
  apps): it tests the demo apps. The client's behavior is covered by the
  helper tests' `data-pagy` assertions.
- **Release tooling, docs sites, `scripts/`, `tasks/` (repo rake tasks).**

## Non-goals

- **Reworking RFC 0282's adapters.** The `ScrollMetadata` adapters stay
  duck-typed. The one change is that `KaminariAdapter#call` awaits
  `prev_page`/`next_page`, because they are async here (Open question 2);
  awaiting a plain value is a no-op, so 0282's stubbed specs are unaffected.
  `inertia-scroll-metadata-real-pagination` owns that change.
- **A trails-native pagination API.** Apps choose a gem's API as in Rails.
- **geared-pagination.** Already ported (RFC 0262); no change.
- **Older Pagy major versions** (≤ 9.x, the `extras/` layout). 43.x reorganized
  the gem; we port the current layout only.

## Alternatives considered

- **Port only one gem.** Kaminari is the long-standing default and the one
  most existing apps use; Pagy is what new apps pick and what inertia-rails
  docs show. Porting one leaves half of ported apps unable to boot. Both
  are small (~1.5k and ~3k lib lines).
- **Three Kaminari packages mirroring the gems.** The split lets Ruby apps
  skip ActiveRecord or ActionView; trails always has both, so three packages
  add publishing cost and nothing else. `parity:api` scores by file, not
  package, so one package loses no parity signal.
- **Rewrite Pagy's helpers as `.tse` partials.** Upstream renders strings on
  purpose (speed, framework independence); partials would break test parity.

## Rollout

1. Setup: `kaminari-vendor-and-package`, `pagy-vendor-and-package`.
2. Kaminari: `kaminari-models`, `kaminari-activerecord`,
   `kaminari-view-helpers`, then the test stories and
   `kaminari-generators-and-requests`. After this phase
   `User.page(2).per(10)` and `paginate(users)` work in an app.
3. Pagy core: `pagy-request-and-abilities`, `pagy-offset`, `pagy-i18n`,
   `pagy-js-client`, `pagy-url-and-data-helpers`, `pagy-nav-helpers`.
   After this phase `pagy(:offset, scope)` and `seriesNav()` work.
4. Pagy paginators and the rest: `pagy-keyset`, `pagy-keynav`,
   `pagy-calendar`, `pagy-search-paginators`, `pagy-styled-nav-helpers`,
   `pagy-console-and-sync`, then `pagy-cross-cutting-tests`.
5. Integration: `inertia-scroll-metadata-real-pagination`.

## Verification

- `pnpm parity:api` lists `kaminari` and `pagy` at 100% of the scored
  surface, with the §5 exclusions as `PERMANENT` receipts.
- `pnpm parity:test` reaches every Kaminari test (331, none skipped) and
  every Pagy unit/api example (551) except the 30 `PERMANENT-SKIP:` ones:
  11 Sequel adapter tests, 13 `cli_test` tests and 6 `version_test`
  repo-file checks.
- In an app from `trails new`, a scaffolded index paginated with Kaminari and
  another with `pagy(:offset)` render page links, and `pagy(:keyset)` pages a
  10k-row table without `OFFSET` in the SQL log.
- RFC 0282's dummy-app actions that paginate (the scroll-prop actions in
  `spec/dummy`) run against real `@blazetrails/kaminari` and
  `@blazetrails/pagy` collections, with the `test/support` fixtures deleted.
  (`scroll_metadata_spec` itself stubs both constants, so it proves nothing
  here.)

## Open questions

1. **The pins' authority.** Neither gem is in Rails' Gemfile.lock; this RFC
   admits Kaminari 1.3.3 and Pagy 43.8.9 as RFC 0220 admitted warden.
2. **Async readers — decided.** `total_count`, `total_pages`, `last_page?`,
   `out_of_range?`, `next_page`, `prev_page` and `paginated?` all reach
   `total_count`, so all are async. `total_count` caches in `@total_count`
   (`active_record_relation_methods.rb:18`), so the first await is the only
   query. Callers await: `paginate(users)` and `page_entries_info` await it
   before rendering, and inertia's `KaminariAdapter` awaits
   `prev_page`/`next_page` (Non-goals). The alternative, preloading the count
   when the relation loads, was rejected: it runs a `COUNT` for every
   `page()` call even when no reader is used, which `without_count` exists to
   avoid.
3. **Pagy `deprecated.rb` vs `next.rb`.** Port both and select by
   `PAGY_NEXT` (recommended), or port only `next.rb` since trails has no
   legacy callers? Porting both keeps `api/*_test` parity.

## Changelog

- 2026-12-08: initial RFC
- 2026-12-08: review fixes:
  - Reassigned Pagy tests to the story with every class they reach; added
    `pagy-cross-cutting-tests`.
  - Excluded the Pagy CLI and `version_test`'s repo-file checks; listed all
    30 skips.
  - Assigned `kaminari.yml`, the Pagy stylesheets, `config/pagy.rb`,
    `lib/pagy/console.rb` and the test support.
  - Added `extraTestPaths` for `test/api`.
  - Decided the Kaminari async reader set and the inertia adapter change.
