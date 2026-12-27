---
rfc: "0282-inertia-rails-port"
title: "@blazetrails/inertia: port the inertia-rails gem"
status: active
created: 2026-12-08
updated: 2026-12-27
owner: "@deanmarano"
packages:
  - inertia
  - actionpack
  - actionview
  - actioncable
  - activerecord
  - activejob
  - trailties
  - trails-tsc
  - vite-trails
clusters:
  - in-setup
  - in-core
  - in-features
  - in-testing
  - in-tooling
related-rfcs:
  - "0281-view-component-gem-port"
---

# RFC 0282 — Port the inertia-rails gem

## Summary

Port the `inertia_rails` gem (3.24.0, the latest 3.x tag,
`https://github.com/inertiajs/inertia-rails` tag `v3.24.0`) to a new published
package, `@blazetrails/inertia`, file for file and spec for spec. A controller
renders a client-side page component with server-resolved props:

```ts
class UsersController extends ApplicationController {
  async index() {
    this.render({
      inertia: "Users/Index",
      props: { users: () => User.all(), stats: InertiaRails.defer(() => slowStats()) },
    });
  }
}
```

The client is the upstream `@inertiajs/react`, `@inertiajs/vue3` or
`@inertiajs/svelte` package, bundled by vite-trails. The install generator
wires it. A trails-only extension types the page props end to end (Design §6).

## Motivation

- **Operator direction.** Inertia is the Rails ecosystem's way to build a
  React/Vue/Svelte SPA without a separate API. JavaScript developers coming to
  trails will look for it. It is the counterpart of the ViewComponent port
  (RFC 0281): that RFC serves server-rendered views, this one serves
  client-rendered pages.
- **The dependencies are mostly met.** The gemspec has one runtime
  dependency, `railties >= 6`. The gem also uses actionpack and actionview.
  Live props use ActionCable and ActiveJob. ActiveRecord is used by
  `LiveBroadcastable` (included on AR load, `engine.rb:25-29`) and by
  precognition's `while_preventing_writes` (`middleware.rb:22`). The SSR dev
  server is found through ViteRuby. All of these are ported, ViteRuby as
  `vite-assets` / `vite-trails` (`vendor/sources.ts`, `vite_ruby@3.11.1`).
  Pagy and Kaminari are not ported. `ScrollMetadata` only detects them
  (`scroll_metadata.rb:25-45`); §8 covers how that ports.
- **No prior art.** `grep -rli inertia rfcs` finds nothing (2026-12-08), and
  nothing under `packages/` or `vendor/` names the gem.

## Design

### 1. Package, vendor anchor and enrollment

`packages/inertia` follows `packages/warden` (RFC 0220): it is published,
`type: module`, and depends on `@blazetrails/actionpack`,
`@blazetrails/actionview`, `@blazetrails/activesupport` and
`@blazetrails/ruby-compat`. `@blazetrails/actioncable`,
`@blazetrails/activejob`, `@blazetrails/activerecord` and
`@blazetrails/vite-trails` are optional peers, loaded only by live props,
precognition's write guard and SSR. The Ruby module `InertiaRails` keeps its
constant path (`InertiaRails.defer`, `InertiaRails.Configuration`). File paths
mirror `lib/inertia_rails/*.rb` in kebab-case (`props_resolver.rb` →
`lib/props-resolver.ts`).

A `vendor/sources.ts` entry vendors the gem with these fields:

- `libPath: "lib/inertia_rails"`
- `libEntryFile: "lib/inertia_rails.rb"`
- `extraLibPaths: ["app/controllers/inertia_rails", "app/channels/inertia_rails", "app/jobs/inertia_rails", "lib/generators/inertia", "lib/generators/inertia_templates", "lib/generators/inertia_tw_templates", "lib/puma/plugin"]`
- `testPath: "spec"`

The package is enrolled in `parity:api` and `parity:test` from day one. The
suite is RSpec. `mini_magick` is already enrolled with `testPath: "spec"`, so
`parity:test` already handles `describe`/`it` naming. Each `*_spec.rb` ports to
a `.test.ts` with the same `describe`/`context`/`it` titles. The gem is not in
`vendor/rails/v8.0.5.2/Gemfile.lock`; the entry's comment cites this RFC as
the pin's authority, as warden's does.

`spec/dummy` and `spec/support` hold about 2.4k lines of Ruby. The 13
dummy controllers and `routes.rb` are about 1.8k of that. They port to
`packages/inertia/test/dummy` and `test/support`. `inertia-test-dummy-app`
ports the app shell: config, the application controller and layout,
`spec/support` (including `shared_examples.rb`), and a `routes.rb` that starts
empty. Each spec story ports the dummy controllers and routes its examples
hit. The dummy app therefore grows with the features, and no story ports
controllers for code that does not exist yet.

`engine.rb` wires pieces owned by several stories. The vendor story ports
the `Engine` class with no initializers, and each initializer lands with the
code it wires:

| Initializer                                                                  | Story                                                    |
| ---------------------------------------------------------------------------- | -------------------------------------------------------- |
| `configure_rails_initialization` (`Middleware`)                              | `inertia-middleware`                                     |
| `configure_rails_initialization` (`Devtools::Middleware`), `devtools` routes | `inertia-devtools`                                       |
| `live_frameworks`, `live_broadcastable`                                      | `inertia-live-props`                                     |
| `action_controller`, `flash_extension`, `request`, `debug_exceptions`        | `inertia-controller`                                     |
| `renderer`, `mapper`                                                         | `inertia-renderer`                                       |
| `better_errors`                                                              | `inertia-vendor-and-package`, receipted `PERMANENT` (§8) |

### 2. Rendering core

- **`render inertia:`** is registered by `ActionController::Renderers.add
:inertia` in the engine's `inertia_rails.renderer` initializer
  (`engine.rb:37-57`). `extensions/mapper.rb` is only the `inertia` route
  helper. `Renderer` (`lib/inertia_rails/renderer.rb`, 255 lines) builds the
  page object: `component`, `props`, `url`, `version`, plus `mergeProps`,
  `deferredProps`, `onceProps`, `scrollProps`, `encryptHistory` and
  `clearHistory`. On an `X-Inertia` request it renders JSON. Otherwise it
  renders `inertia.html.erb` (ported to `inertia.html.tse`) with the page
  embedded. The renderer calls the controller
  (`inertia_configuration`, `inertia_shared_data`, `inertia_view_assigns`,
  `inertia_collect_flash_data`, `inertia_meta`), so `inertia-controller` comes
  before `inertia-renderer`. It also reaches `SSRRenderer`, `MetaTagBuilder`
  and `Devtools` (`renderer.rb:25,51,97,103,208`). `inertia-renderer` creates
  those three modules as seams. `SSRRenderer#render` returns `nil`, as it
  does when SSR is disabled. `MetaTagBuilder` is empty.
  `Devtools.recorder` returns `nil`, as it does when devtools is off.
  `inertia-ssr`, `inertia-meta-tags` and `inertia-devtools` replace those
  bodies. `Controller#inertia_meta` is added with `inertia-meta-tags`. Until
  then, the seam builder answers it.
- **`Controller`** (`controller.rb`) is a concern included into
  `ActionController::Base`. It provides `inertia_share`, `inertia_config`,
  `use_inertia_instance_props`, the `redirect_to` 409 handling, and the error
  sharing that goes through the session. Ruby's class-level `inertia_share`
  with a block, a lambda or a hash becomes a static call taking a closure. A
  per-class share chain uses own-property memo guards (CLAUDE.md:
  "`inherited` is deferred").
- **`PropsResolver`** (`props_resolver.rb`, `props_resolver/*`) is the
  densest file. It handles partial reloads (`X-Inertia-Partial-Data` /
  `-Except`), dotted-key expansion, `to_inertia`, and prop-type evaluation.
  Closures are evaluated with the controller as receiver
  (`PropEvaluator#call`'s `instance_exec`). In TS they are arrow functions
  that close over the controller, or `function` callbacks invoked with
  `.call(controller)`. Both forms are accepted, as Ruby accepts procs that
  take arity 0 or 1.
- **Prop types** (`always`, `optional`, `lazy` (deprecated), `defer`,
  `merge`, `deep_merge`, `once`, `cached`, `scroll`) are small classes over
  the `PropMergeable` / `PropOnceable` / `PropCacheable` / `PropLiveable`
  mixins. Seven of them `prepend PropLiveable`, so `prop_liveable.rb` belongs
  to `inertia-prop-types`, not `inertia-live-props`. Mixins follow the repo's `include` idiom (CLAUDE.md, "Ruby idioms").
- **`Middleware`** handles asset-version mismatch (409 with
  `X-Inertia-Location`), the 302 → 303 rewrite for PUT/PATCH/DELETE, and
  flash keeping on empty responses.
- **`config.version`** defaults to the vite-trails manifest digest when
  vite-trails is loaded, as inertia-rails defaults to `ViteRuby.digest`.

### 3. Features

- **SSR.** `SSRRenderer` POSTs the page JSON to the node SSR server. In dev it
  asks vite-trails whether the dev server is running, replacing the
  `ViteRuby.instance.dev_server_running?` probe in `ssr.rb:8`. The Puma plugin
  (`lib/puma/plugin/inertia_ssr.rb`, 198 lines) spawns and supervises the SSR
  process next to the app server. trails has no Puma. Its `trails server`
  (`packages/trailties/lib/commands/server.ts`) gets a plugin hook with the
  same lifecycle: booted, stopped and restart. The plugin ports onto that
  hook, and its spec ports against it (Open question 2).
- **Precognition** (`precognition.rb`): validation-only requests that return
  204 or 422 without running the action body.
- **Live props** (`live_prop.rb`, `prop_liveable.rb`, `live_broadcast*.rb`,
  `live_stream.rb`, `app/channels/.../live_channel.rb`,
  `app/jobs/.../live_broadcast_job.rb`) use ActionCable streams and an
  ActiveJob broadcast job. Both are ported packages.
- **Devtools** (`lib/inertia_rails/devtools/*`, 1,079 lines, and
  `Devtools::EntriesController`) is a dev-only request recorder. It captures
  each Inertia response, classifies props, redacts secrets, and locates source
  lines. `source_locator.rb` and `route_locator.rb` read Ruby
  `caller_locations` and `source_location`. In TS they read the V8 stack and
  the source maps trails already emits. Any call with no equivalent is
  receipted `@missingRailsCall … — PERMANENT`.

### 4. Test helpers

`testing.rb`, `rspec.rb` (and `rspec/deprecated.rb`) and `minitest.rb` stay in
`@blazetrails/inertia`, so `parity:api` scores them with the rest of the gem.
They are exported from a `@blazetrails/inertia/testing` subpath, so the main
entry never loads Vitest:

- `lib/testing.ts` ports `testing.rb`, the `inertia` response inspector.
- `lib/rspec.ts` ports `rspec.rb` and `rspec/deprecated.rb`. Each RSpec matcher
  (`render_component`, `have_exact_props`, `include_props`, …) becomes a
  Vitest custom matcher (`toRenderComponent`, `toHaveExactProps`, …)
  registered with `expect.extend` when `@blazetrails/inertia/testing/vitest`
  is imported.
- `lib/minitest.ts` ports `minitest.rb` as assertions on trails' integration
  test case.

`@blazetrails/vitest-matchers` is not touched. It stays Ruby-semantics
assertion matchers that depend only on `ruby-compat`.

Few spec files assert through these helpers. A grep of `spec/` finds only
`rspec_helper`, `rails_mimic`, `prop_transformer`, `devtools`,
`preserve_big_integers` and `flash_sharing`. Only the stories that own those
files depend on `inertia-test-helpers`.

### 5. Generators

- `inertia:install` (`install_generator.rb`, `frameworks.yml`,
  `js_package_manager.rb`, `helpers.rb`): picks React, Vue or Svelte, TS or
  JS, and Tailwind or not. It writes `app/frontend/entrypoints/inertia.{ts,tsx}`,
  the layout, the initializer, the example page and the `bin/dev` Procfile
  entry. trails always has vite-trails, so the `--vite` (install vite_rails)
  arm installs nothing and only checks that vite-trails is configured. The
  rake task `inertia_rails:install:{react,vue,svelte}` ports as `trails`
  tasks that call the generator.
- `inertia:controller`, `inertia:scaffold`, `inertia:scaffold_controller` and
  the `inertia_templates` / `inertia_tw_templates` page templates. These emit
  TS controllers (trails' scaffold controller shape) and `.tsx`/`.vue`/`.svelte`
  pages. The generated controller passes props through the typed helper from
  §6.

### 6. Typed page props (trails-only extension)

This is not in the gem. It is marked `@trailsExtension`, scored outside
`parity:api`, and is the reason a JS developer picks trails over Rails here.

- `render({ inertia: "Users/Index", props })` is generic over a page-props
  registry. `declare module "@blazetrails/inertia" { interface InertiaPages {
"Users/Index": { users: User[]; stats: Deferred<Stats> } } }`. With the
  registry declared, `tsc` rejects a missing or mistyped prop at the
  controller. Without it, `props` is `Record<string, unknown>`, so untyped
  apps compile unchanged.
- Prop wrappers carry their client-side shape: `Deferred<T>` and
  `Optional<T>` are `T | undefined` on first load, `Merge<T[]>` is `T[]`, and
  so on. The package exports a `PageProps<"Users/Index">` type that the
  client page component imports. The generated `types/index.ts`
  (`install/templates/*/types/index.ts`) re-exports it. The
  controller and the page then share one source of truth.
- The registry is hand-declared in v1. Generating it from `render` sites in
  `trails-tsc` is a follow-up, not in this RFC (Open question 1).

### 7. File map

| Ruby files                                                                                                                                              |            Lines | Story                         |
| ------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------: | ----------------------------- |
| `lib/inertia_rails.rb`, `version.rb`, `configuration.rb`, `errors.rb`, `current.rb`, `engine.rb` (class only), `lib/tasks/inertia_rails.rake`           |             ~450 | `inertia-vendor-and-package`  |
| `spec/dummy` shell (config, application controller, layout, empty routes), `spec/support/**`                                                            |             ~600 | `inertia-test-dummy-app`      |
| `base_prop.rb`, `*_prop.rb`, `prop_{mergeable,onceable,cacheable,liveable,evaluator}.rb`, `scroll_metadata.rb`, `raw_json.rb`, `big_integers.rb`        |             ~560 | `inertia-prop-types`          |
| `props_resolver.rb`, `props_resolver/{dotted_keys,partial_filter}.rb`                                                                                   |              489 | `inertia-props-resolver`      |
| `controller.rb` (except `inertia_meta`), `helper.rb`, `flash_extension.rb`, `xsrf_cookie_refresh_policy.rb`, `extensions/{request,debug_exceptions}.rb` |             ~490 | `inertia-controller`          |
| `renderer.rb`, `extensions/mapper.rb`, `app/views/inertia.html.erb`, `static_controller.rb`, SSR/meta/devtools seams                                    |             ~315 | `inertia-renderer`            |
| `meta_tag.rb`, `meta_tag_builder.rb`, `Controller#inertia_meta`                                                                                         |             ~180 | `inertia-meta-tags`           |
| `middleware.rb`                                                                                                                                         |              199 | `inertia-middleware`          |
| `ssr.rb`, `ssr_renderer.rb`                                                                                                                             |              158 | `inertia-ssr`                 |
| `lib/puma/plugin/inertia_ssr.rb` (onto the `trails server` hook)                                                                                        |              198 | `inertia-ssr-server-plugin`   |
| `precognition.rb`                                                                                                                                       |               66 | `inertia-precognition`        |
| `live_prop.rb`, `live_broadcast{,able}.rb`, `live_stream.rb`, live channel, broadcast job                                                               |             ~205 | `inertia-live-props`          |
| `devtools.rb`, `devtools/{config,middleware,collector,recorder,body_capture,entry_builder,entry_store}.rb`, `Devtools::EntriesController`               |             ~810 | `inertia-devtools`            |
| `devtools/{redaction,prop_classifier,source_locator,route_locator}.rb`                                                                                  |              307 | `inertia-devtools-locators`   |
| `testing.rb`, `rspec.rb`, `rspec/deprecated.rb`                                                                                                         |              470 | `inertia-test-helpers`        |
| `minitest.rb`                                                                                                                                           |              137 | `inertia-minitest-helpers`    |
| `generators/inertia/install/**`, `generators/helper.rb`                                                                                                 | ~650 + templates | `inertia-install-generator`   |
| `generators/inertia/{controller,scaffold,scaffold_controller}`, `inertia_templates`, `inertia_tw_templates`, `generators/*_template_base.rb`            | ~350 + templates | `inertia-scaffold-generators` |
| (trails-only) page-props registry and wrapper types                                                                                                     |                — | `inertia-typed-page-props`    |

The spec counts below match every `it` / `specify` form (`it '…'`,
`it { … }`, `it do`) in v3.24.0. They total 1,178 before shared-example
expansion (`spec/support/shared_examples.rb`, 16 call sites), plus 64
minitest tests in `test/`. Each file has one owning story.

| Spec file(s)                                                                                                         |          Examples | Story                                 |
| -------------------------------------------------------------------------------------------------------------------- | ----------------: | ------------------------------------- |
| `configuration_spec.rb`                                                                                              |                35 | `inertia-vendor-and-package`          |
| `{always,base,lazy,defer,merge,once,cached}_prop_spec.rb`, `prop_{mergeable,onceable,cacheable,transformer}_spec.rb` |               126 | `inertia-prop-types-test`             |
| `scroll_{prop,metadata}_spec.rb`, `raw_json_spec.rb`, `{,preserve_}big_integers_spec.rb`                             |                61 | `inertia-scroll-and-json-test`        |
| `props_resolver_spec.rb` `:1-811` / `:812-1686`                                                                      |           74 / 79 | `inertia-props-resolver-test-{1,2}`   |
| `props_resolver/dotted_keys_spec.rb`                                                                                 |                27 | `inertia-props-resolver`              |
| `rendering_spec.rb` `:1-377` / `:378-824` / `:825-1328` / `:1329-1751`                                               | 41 / 54 / 50 / 43 | `inertia-rendering-test-{1,2,3,4}`    |
| `{,conditional_,error_,flash_}sharing_spec.rb`                                                                       |                51 | `inertia-sharing-test`                |
| `request`, `response`, `conditional_get_variant`, `renderer`, `static_controller` `_spec.rb`                         |                63 | `inertia-request-response-test`       |
| `helper`, `rails_mimic`, `encrypt_history`, `instrumentation` `_spec.rb`                                             |                48 | `inertia-helper-instrumentation-test` |
| `meta_tag_spec.rb`, `meta_tag_rendering_spec.rb`                                                                     |                52 | `inertia-meta-tags`                   |
| `middleware_spec.rb`                                                                                                 |                37 | `inertia-middleware`                  |
| `ssr_spec.rb`                                                                                                        |                57 | `inertia-ssr`                         |
| `puma_plugin_spec.rb`                                                                                                |                 6 | `inertia-ssr-server-plugin`           |
| `precognition_spec.rb`                                                                                               |                43 | `inertia-precognition`                |
| `live_{prop,broadcast,channel,frameworks,stream}_spec.rb`                                                            |                48 | `inertia-live-props`                  |
| `devtools_spec.rb`                                                                                                   |                91 | `inertia-devtools-test`               |
| `devtools/{config,entry_store}_spec.rb`                                                                              |                 7 | `inertia-devtools`                    |
| `devtools/{redaction,source_locator}_spec.rb`                                                                        |                 9 | `inertia-devtools-locators`           |
| `rspec_helper_spec.rb`                                                                                               |                88 | `inertia-rspec-helper-test`           |
| `test/integration/inertia_test.rb` (minitest)                                                                        |                64 | `inertia-minitest-helpers`            |
| `generators/install/install_generator_spec.rb`, `generators/generators_helper_spec.rb`                               |                12 | `inertia-install-generator`           |
| `generators/{controller,scaffold}/*_spec.rb`                                                                         |                 3 | `inertia-scaffold-generators`         |

**Sequencing.**

- **Setup.** `inertia-vendor-and-package`, then `inertia-test-dummy-app`.
- **Core chain.** `inertia-prop-types`, then `inertia-props-resolver`.
  `inertia-controller` follows the vendor story, and `inertia-renderer` needs
  both the controller and the props resolver.
- **Request specs.** Every story that ports a request spec depends on
  `inertia-test-dummy-app`, plus the lib stories whose code its examples
  reach:
  - `meta_tag_rendering_spec`'s SSR context gives `inertia-meta-tags` a dep
    on `inertia-ssr`.
  - `instrumentation_spec`'s `ssr.inertia_rails` events give
    `inertia-helper-instrumentation-test` the same dep.
  - `devtools_spec`'s precognition requests give `inertia-devtools-test` a
    dep on `inertia-precognition`.
- **Test helpers.** Only the owners of the six helper-using files depend on
  `inertia-test-helpers` (§4).
- **No parking.** Lib-only stories own no spec file. Their specs belong to
  the `*-test` stories that depend on them, so nothing is parked to be
  unparked later.

### 8. Scope

**Ported:** everything under `lib/` and `app/`, every generator, and every
spec, with the following exceptions.

**Out, permanent:**

- **The `--vite` install arm installing vite_rails**, and the
  `rails_vite` / jsbundling `tmp/rails-vite.json` probe in `ssr.rb:13-18`.
  trails ships vite-trails and no alternative bundler, so these arms are
  receipted `PERMANENT`, and spec examples that exercise them are
  `it.skip` with `PERMANENT-SKIP:`.
- **Puma internals** (`Puma::Plugin.create`, `launcher.events` APIs) are
  replaced by the `trails server` hook (§3). The Puma-version branches
  (`respond_to?(:after_booted)`) collapse to one path.
- **No Pagy or Kaminari port.** `ScrollMetadata::KaminariAdapter` and
  `PagyAdapter` are ported. They detect their library through a ruby-compat
  constant lookup (`defined?(Kaminari)`, `defined?(Pagy)`), so they are
  inert unless an app supplies objects of that shape.
  `scroll_metadata_spec.rb` already stubs both constants (`stub_const`,
  `instance_double`), so those examples port as written. Dummy-app actions
  that build real Pagy or Kaminari pages use small `Pagy` /
  `Kaminari::PageScopeMethods` fixtures in `test/support`. No example is
  parked for this, and a `geared-pagination` adapter is out of scope.
- **`better_errors` extension** (`extensions/better_errors.rb`): there is no
  trails better_errors. It is receipted `PERMANENT`.
- **The gem's own `docs/`, `lefthook.yml`, release tooling.**

## Non-goals

- **Porting the Inertia JS client.** The client is the upstream `@inertiajs/*`
  npm packages, used unmodified.
- **A trails-specific client router or page protocol.** The wire protocol is
  Inertia's, unchanged, so any Inertia client adapter works.
- **Generating the typed-props registry from controller source** (§6). That
  is a follow-up RFC if v1 proves the types out.

## Alternatives considered

- **Port only the protocol (a small hand-written adapter):** it is smaller,
  but it loses spec parity, the generators, SSR supervision and devtools. It
  would also drift from upstream with every Inertia release.
- **Typed props inferred from controllers with no registry:** this needs a
  `trails-tsc` pass over `render` sites before anything is typed. The
  registry gives the same safety now and leaves inference as a later
  addition.
- **Mirror the gem name (`@blazetrails/inertia-rails`):** the `-rails` suffix
  means "for Rails", which is redundant in the trails scope. This matches
  `vite_rails` → `vite-trails`.

## Rollout

1. Setup: `inertia-vendor-and-package` and `inertia-test-dummy-app`.
2. Core:
   - `inertia-prop-types`
   - `inertia-props-resolver`
   - `inertia-controller`
   - `inertia-renderer`
   - `inertia-middleware`
   - `inertia-test-helpers` and `inertia-minitest-helpers`

   After phase 2, a controller renders an Inertia page and answers partial
   reloads and version mismatches.

3. Spec ports: the `*-test` stories.
4. Features:
   - `inertia-meta-tags`
   - `inertia-ssr` and `inertia-ssr-server-plugin`
   - `inertia-precognition`
   - `inertia-live-props`
   - `inertia-devtools` and `inertia-devtools-locators`
5. Tooling and extension:
   - `inertia-install-generator`
   - `inertia-scaffold-generators`
   - `inertia-typed-page-props`

## Verification

- `pnpm parity:api` lists `inertia` at 100% of the scored surface. The §8
  exclusions appear as `PERMANENT` receipts. §6 is excluded as a trails
  extension.
- `pnpm parity:test` counts the gem's suite (1,178 RSpec `it` examples in `spec/`,
  before shared-example expansion, and 64 minitest tests in `test/`). It reaches every test that is not parked
  `PERMANENT-SKIP:` under §8.
- In an app from `trails new`, `trails g inertia:install --framework react
--typescript` followed by `trails g inertia:scaffold Post title:string`
  boots under `bin/dev`. The posts index renders client-side, and SSR renders
  when enabled. `tsc` rejects a controller that omits a prop declared in
  `InertiaPages`.

## Open questions

1. **Typed-props registry shape.** The proposal uses a hand-declared
   `InertiaPages` interface with wrapper types (§6). Confirm this before
   `inertia-typed-page-props`, or rule that inference from render sites is
   needed in v1.
2. **`trails server` plugin hook.** The SSR supervisor needs a server
   lifecycle hook. Should it be a generic trailties plugin API, so Puma's
   plugin model gets one TS equivalent, or a narrow hook inertia registers? The
   recommendation is the generic API, owned by `inertia-ssr-server-plugin`.
3. **The pin's authority.** `inertia_rails` is not in Rails' Gemfile.lock;
   this RFC admits 3.24.0 as RFC 0220 admitted warden 1.2.9.

## Changelog

- 2026-12-08: initial RFC
- 2026-12-08: review fixes:
  - Recounted examples (1,178), including one-liner `it { }` / `it do`.
  - Split the dummy app out of the vendor story and grew it per spec story.
  - Assigned each engine initializer to a story.
  - Moved `PropLiveable` to prop types.
  - Put the controller before the renderer, with SSR, meta and devtools seams.
  - Narrowed the deps on `inertia-test-helpers`.
  - Added activerecord.
  - Kept Pagy and Kaminari as duck-typed adapters.
  - Moved the matchers to `@blazetrails/inertia/testing`.
  - Split rendering, request/response and the test helpers.
  - Fixed the location of the renderer registration.
