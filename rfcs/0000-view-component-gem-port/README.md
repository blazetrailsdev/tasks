---
rfc: "0000-view-component-gem-port"
title: "@blazetrails/view-component: port the ViewComponent gem onto precompiled templates"
status: draft
created: 2026-12-08
updated: 2026-12-08
owner: "@deanmarano"
packages:
  - view-component
  - actionview
  - trails-tsc
  - trailties
  - actionpack
  - i18n
  - activejob
  - actionmailer
clusters:
  - vc-setup
  - vc-core
  - vc-features
  - vc-testing
  - vc-tooling
related-rfcs:
  - "0220-warden-gem-port"
  - "0273-devise-gem-port"
---

<!-- Unnumbered until merge: copy this dir to `rfcs/0000-your-slug`, keep `rfc:`
     as 0000-your-slug and the H1 below number-free. `scripts/finalize-rfc.mjs`
     swaps 0000 for the assigned number at merge. Never use a `draft-` prefix —
     `draft` is a lifecycle status, not a dir prefix (see top-level README). -->

# RFC — Port the ViewComponent gem

## Summary

Port the `view_component` gem (4.25.0, the latest release on rubygems.org,
`https://github.com/ViewComponent/view_component` tag `v4.25.0`) to a new
published package, `@blazetrails/view-component`, file for file and test for
test. A component is a TypeScript class that extends `ViewComponent::Base`,
takes its arguments in its constructor, and renders a sidecar `.tse` template
or its own `call` method:

```ts
export class UserCardComponent extends ViewComponent.Base {
  constructor({ user }: { user: User }) {
    super();
    this.user = user;
  }
}
```

```tse
<%= render(new UserCardComponent({ user: currentUser })) %>
```

The one design decision this RFC needs from the operator before it goes
active is how ViewComponent's runtime `Compiler` plugs into trails'
precompile step (Design §2, Open question 1).

## Motivation

- **Operator direction.** A typed, class-based component layer is trails'
  biggest win for JavaScript developers over default Rails views. A partial's
  locals are an untyped hash; a component's are a constructor signature `tsc`
  checks at every `render` site. JavaScript developers arrive expecting
  components, and ViewComponent is the Rails ecosystem's answer, so trails
  ports it faithfully rather than inventing a React-shaped layer.
- **It is the only Rails component library with this reach.** ViewComponent
  is GitHub's gem, used by Primer, and its API (`renders_one`,
  `renders_many`, `with_collection`, `render_inline`) is what a Rails
  developer will look for.
- **Its dependencies are met.** The gemspec's runtime dependencies are
  `actionview >= 7.1.0`, `activesupport >= 7.1.0` and `prism >= 1.0`
  (rubygems.org API). actionview and activesupport are ported. `prism` is
  used only by `CacheDigest` to parse Ruby source
  (`lib/view_component/cache_digest.rb:164,186,366-470`); Design §5 scopes it.
- **No prior art in the backlog.** `pnpm tasks list | grep -i component`
  (2026-12-08) finds only unrelated URI / OpenAPI stories, and
  `grep -rli view_component rfcs` finds nothing. Nothing under `packages/`
  or `vendor/` names the gem.

## Design

### 1. Package, vendor anchor and enrollment

`packages/view-component` is modelled on `packages/warden` (RFC 0220):
published, `type: module`, depending on `@blazetrails/actionview`,
`@blazetrails/activesupport` and `@blazetrails/ruby-compat`. The name follows
docs/ruby-ts-conventions.md: the gem `view_component` is kebab-case
`view-component`, the npm scope is `@blazetrails/`, and Ruby's
`ViewComponent::Base` keeps its constant path (`ViewComponent.Base`). File
paths mirror `lib/view_component/*.rb` in kebab-case
(`slotable.rb` → `lib/slotable.ts`, `inline_template.rb` →
`lib/inline-template.ts`). Every `__vc_`-prefixed Rails method takes the spelling
docs/ruby-ts-conventions.md produces (leading underscores collapse; a method
Rails marks private also gets the `_`-prefixed candidate), checked by
`pnpm parity:api:naming-shape`; no story invents its own spelling.
Sidecar and component files are kebab-case like every other file:
`user_card_component.rb` / `.html.erb` are `user-card-component.ts` /
`.html.tse`, and `Base.sidecar_files`' glob is ported against that spelling.

The gem is vendored by a `vendor/sources.ts` entry (`libPath:
"lib/view_component"`, `libEntryFile: "lib/view_component.rb"`,
`extraLibPaths: ["app/controllers", "app/controllers/concerns/view_component",
"lib/generators/view_component"]`, `testPath: "test/sandbox/test"`) and
enrolled in `parity:api` and `parity:test` from day one. ViewComponent is not
in `vendor/rails/v8.0.5.2/Gemfile.lock`; the entry's comment cites this RFC as
the pin's authority, as warden's does (`vendor/sources.ts:355-356`).

### 2. The compiler and the precompile step (needs an operator ruling)

ViewComponent compiles a component's templates at its first render:

- `Base#render_in` calls `self.class.__vc_compile(raise_errors: true) unless
self.class.__vc_compiled?` (`lib/view_component/base.rb:125-127`), and the
  engine's `view_component.eager_load_actions` initializer compiles every
  `Base.descendants` at boot when `config.eager_load`
  (`lib/view_component/engine.rb:93-110`).
- `Compiler#compile` (`lib/view_component/compiler.rb:20-63`) gathers the
  sidecar files (`gather_templates`, `:229-280`), then
  `define_render_template_for` (`:116-160`) calls each
  `Template#compile_to_component`.
- `Template#compile_to_component` (`lib/view_component/template.rb:156-168`)
  runs the handler (`compiled_source`, `:228-242`), wraps its Ruby in
  `def call_<variant>_<format>` and `class_eval`s it onto the component, then
  aliases it to `safe_method_name` (`_call_html_user_card_component`).
- `define_render_template_for` `module_eval`s a `render_template_for(details)`
  whose body is a `case` over the compiled templates (`compiler.rb:130-152`).

trails has no eval pipeline: file-backed `.tse` templates are precompiled by
`trails build` / `build-views` into JS modules, and `Template#compile` loads
the emitted module with an awaited `import()`
(packages/actionview/CLAUDE.md, "Templates are precompiled
(Template#compile's module_eval)"). The proposal reuses that step and changes
nothing about it:

1. **Build time: `build-views` learns component sidecars.**
   `packages/trails-tsc/lib/build-views.ts` today walks `app/views`
   (`buildViews`, `:49-51`). It additionally walks `app/components` (Rails'
   `config.view_component.view_component_path`, default
   `app/components`, `lib/view_component/config.rb:106-230`), finds each
   sidecar the way `Base.sidecar_files` does (`base.rb:631-686`: `foo-component.html.tse`,
   `foo-component.html+phone.tse`, `foo-component/foo-component.html.tse`
   beside `foo-component.ts`), and emits
   the same typed stand-in module it emits for a view, with the component
   instance as the receiver type instead of a view context. The stand-in is
   type-checked against the component class, so a template that reads
   `this.user.nmae` fails `tsc`. Inline templates are the same input read
   from a string literal: a `static tseTemplate` field holding a plain
   template literal (Ruby's `erb_template <<~ERB`,
   `lib/view_component/inline_template.rb:10-35`) is read from the
   component's TS AST at build time and emitted as a module beside the
   component. A template literal with an interpolation is a build error.
2. **Run time: `Template#compileToComponent` seats a loaded function.** The
   `class_eval` of `def call_…` becomes: load the emitted module (the
   `rbFLoad`-shaped awaited `import()` actionview's `Template#compile` already
   uses), and seat its default export on the component prototype under
   `callMethodName`, then alias it to `safeMethodName`, as
   `define_method(safe_method_name, instance_method(@call_method_name))` does.
   A template with no emitted module raises `LoadError`, as actionview's does.
3. **`render_template_for` is an ordinary method, not generated source.** The
   `module_eval`'d `case` is data dispatch over `TEMPLATE_n` constants; it is
   ported as one method on `Base` that reads the compiler's template list and
   calls `this[template.safeMethodName]()`. The `methods = Module.new` /
   `@__vc_ancestor_calls` machinery that keeps `render_parent` working
   (`compiler.rb:128-160`, `base.rb:149-185`, `:722-728`) is ported as a
   per-class array of those dispatch closures. Each site carries
   `@missingRailsCall module_eval — PERMANENT` citing the actionview section.
4. **Compilation is awaited.** Because loading a module is async,
   `Compiler#compile` and `Base.__vcCompile` are async. The eager-load
   initializer awaits all of them at boot (the production path, and the
   path `config.eager_load` already takes), and `Base#renderIn` awaits
   `__vcCompile` when the class is not compiled. actionview's render path is
   already async, so this adds no new async boundary. The `@lock`
   (`compiler.rb:13,24`) is a ruby-compat `Monitor` around the awaited
   section, per CLAUDE.md § "The pool monitor guards only sections that span
   an `await`".
5. **A user `def call` needs nothing.** A component that defines `call()` in
   TS has a real method; `Template::InlineCall` (`template.rb:110-141`)
   records it and compiles nothing.

`inherited`'s compile-and-stub (`base.rb:699-741`) has no hook to run in
(CLAUDE.md § "`inherited` is deferred to own-property memo guards"); its
per-class state (`identifier`, `virtual_path`, `@__vc_ancestor_calls`, the
collection parameter) is answered by own-property memo guards read at first
compile. `identifier` comes from the build step's component map, not from
`caller_locations` (`base.rb:731`).

**Needs an operator ruling** (Open question 1): whether component sidecars go
through the same `build-views` step and `.trails/views/` output tree, or a
separate `build-components` step with its own output tree.

### 3. File map

Library files:

| Ruby file                                                                                     | Lines | Story                                 |
| --------------------------------------------------------------------------------------------- | ----: | ------------------------------------- |
| `lib/view_component.rb`, `version.rb`, `deprecation.rb`                                       |    52 | `view-component-vendor-and-package`   |
| `config.rb`, `configurable.rb`, `errors.rb`                                                   |   620 | `view-component-config-and-errors`    |
| `base.rb` instance side, `with_content_helper.rb`, `request_details.rb`, `instrumentation.rb` |  ~600 | `view-component-base-rendering`       |
| (trails-tsc `build-views`: sidecar modules, component map)                                    |     — | `view-component-build-views-sidecars` |
| `template.rb` (except `Template::Inline`), `compile_cache.rb`                                 |   340 | `view-component-template`             |
| `compiler.rb`, `base.rb` class side (`:612-855`)                                              |  ~520 | `view-component-compiler`             |
| `engine.rb` configs, autoload, eager compile, dev reload                                      |   ~90 | `view-component-engine`               |
| `engine.rb` `cache_digest` initializer and `precompute!`                                      |   ~10 | `view-component-cache-digest`         |
| `engine.rb` `serializable` initializer                                                        |     6 | `view-component-serializable`         |
| `engine.rb` preview routes                                                                    |    18 | `view-component-previews`             |
| `engine.rb` `_system_test_entrypoint` route                                                   |     5 | `view-component-system-test-helpers`  |
| `inline_template.rb`, `Template::Inline`, plus the build-views inline emission                |    55 | `view-component-inline-template`      |
| `slotable.rb`, `slot.rb`                                                                      |   616 | `view-component-slots`                |
| (trails-tsc `build-views`: slot-method interface)                                             |     — | `view-component-slot-types`           |
| `collection.rb`                                                                               |    85 | `view-component-collection`           |
| `translatable.rb`                                                                             |   178 | `view-component-translatable`         |
| `cacheable.rb`                                                                                |   236 | `view-component-cacheable`            |
| `cache_digest.rb`, `cache_digest/*.rb`                                                        |   986 | `view-component-cache-digest`         |
| `serializable.rb`, `serializable/proxy.rb`, `active_job_serializer.rb`                        |   160 | `view-component-serializable`         |
| `test_helpers.rb` (except `render_preview`), `test_case.rb`                                   |   320 | `view-component-test-helpers`         |
| `system_test_helpers.rb`, `system_test_case.rb`, system-test controller                       |    77 | `view-component-system-test-helpers`  |
| `preview.rb`, `preview_actions.rb`, previews controller and views, `render_preview`           |   260 | `view-component-previews`             |
| `generators/view_component/{abstract_generator.rb,component,erb,test_unit}`                   |  ~250 | `view-component-component-generator`  |
| `generators/view_component/{locale,preview,stimulus,tailwindcss}`                             |  ~180 | `view-component-auxiliary-generators` |

Test files: `test/sandbox/test/` holds 45 `*_test.rb` files with 813 tests,
counting `components/`, `generators/` and `initializers/`. Every file has one
owning story, and the three files too large for one PR are split at test
boundaries into ranged stories.

| Test file(s)                                                                                                                                              | Tests | Story                                       |
| --------------------------------------------------------------------------------------------------------------------------------------------------------- | ----: | ------------------------------------------- |
| `config_test.rb`                                                                                                                                          |    25 | `view-component-config-test`                |
| `base_test.rb`, `reused_instance_test.rb`                                                                                                                 |    37 | `view-component-base-test`                  |
| `template_regression_test.rb`                                                                                                                             |    13 | `view-component-template-regression-test`   |
| `test_helper_test.rb`, `components/{described_class,my_component,nil_described_class,request_url_component}_test.rb`                                      |    24 | `view-component-test-helpers-test`          |
| `action_view_compatibility`, `layouts`, `mailer`, `instrumentation`, `template_annotation`, `rendering_allocations`, `better_html`, `initializers/engine` |    28 | `view-component-compat-tests`               |
| `inline_template_test.rb`                                                                                                                                 |    19 | `view-component-inline-template`            |
| `collection_test.rb`                                                                                                                                      |    18 | `view-component-collection`                 |
| `translatable_test.rb`, `components/{deeply_nested_translation,relative_translation_partial_component}_test.rb`                                           |    33 | `view-component-translatable`               |
| `serializable_test.rb`                                                                                                                                    |    26 | `view-component-serializable`               |
| `rendering_test.rb` `:1-486` / `:487-961` / `:962-1417`                                                                                                   |   142 | `view-component-rendering-test-{1,2,3}`     |
| `slotable_test.rb` `:1-494` / `:495-978`                                                                                                                  |    79 | `view-component-slotable-test-{1,2}`        |
| `cacheable_test.rb` `:1-550` / `:551-1072` / `:1073-1606`                                                                                                 |   135 | `view-component-cacheable-test-{1,2,3}`     |
| `cacheable_integration_test.rb`, `cacheable_review_test.rb`                                                                                               |    35 | `view-component-cacheable-integration-test` |
| `integration_test.rb` `:1-401` / `:402-799`                                                                                                               |    79 | `view-component-integration-test-{1,2}`     |
| `view_component_system_test.rb`, `system_test_entrypoint_path_traversal_poc_test.rb`                                                                      |     6 | `view-component-system-test-helpers`        |
| `components/{render_preview,without_preview_component}_test.rb`, `default_preview_layout_integration_test.rb`, `security_preview_template_poc_test.rb`    |    21 | `view-component-previews`                   |
| `generators/{component,erb,test_unit}_generator_test.rb`                                                                                                  |    46 | `view-component-component-generator`        |
| `generators/{locale,preview,stimulus,tailwindcss}_generator_test.rb`                                                                                      |    30 | `view-component-auxiliary-generators`       |
| `generators/{haml,slim,rspec}_generator_test.rb`                                                                                                          |    17 | out of scope (§5), `PERMANENT` rows         |

**Sequencing.** `view-component-test-helpers` depends only on
`view-component-base-rendering`, so `render_inline` works on `call()`
components and every story that ports a test file depends on it.
`view-component-template` depends on `view-component-build-views-sidecars`,
since it loads the modules that story emits. Everything that compiles a
sidecar depends on both transitively, through `view-component-compiler`.
Lib-only stories own no test file; their tests are the `*-test` stories that
depend on them, so nothing is parked to be unparked later.

**Content areas are not in this version.** `with_content_areas` was removed
in ViewComponent 3.0; `grep -rn content_area lib` on v4.25.0 finds nothing,
so no story ports it.

### 4. Idiom decisions every story inherits

- **Ruby kwargs `initialize(user:)` is a constructor taking one options
  object**, `constructor({ user }: { user: User })`, per CLAUDE.md § "Ruby
  idioms" (kwargs). `__vc_validate_initialization_parameters!`
  (`base.rb:833-838`) and the collection parameter checks (`:816-855`) read
  the parameter names from the constructor's declared options type, which the
  build step records in its component map, since JS has no
  `instance_method(:initialize).parameters`.
- **`renders_one` / `renders_many` define methods with `define_method`**
  (`slotable.rb:75-185`). They are `rbModDefineMethod` on the component class
  at the call site, which is a static block in the class body. Slot setters
  are `withHeader(...)`, `withHeaderContent(...)`, and the reader is `header`
  (a getter), per CLAUDE.md § "Generated attribute readers are properties".
  The build step emits a declaration-merged interface so `tsc` sees them.
- **`Slot#method_missing`** (`slot.rb:114-126`) forwards to the wrapped
  component; it is a new definer row in docs/method-missing-definers.md,
  decided in `view-component-slots`.
- **`InlineTemplate`'s class-level `method_missing`** (`inline_template.rb:10-39`)
  answers any `*_template` name. trails' registered handlers are a closed set
  per application, so it is a static `tseTemplate` field per handler, read by
  the build step; there is no Proxy.
- **Helpers proxy** (`base.rb:285-315`): `helpers` returns the view context;
  `config.view_component.strict_helpers_enabled`'s `method_missing` arm is the
  same definer decision.

### 5. Scope

**Ported:** everything under `lib/view_component/` and `app/` except the
items below, every generator a trails app can use, and every test file under
`test/sandbox/test/` whose subject is ported.

**Out, permanent:**

- **Anything that evaluates Ruby source at run time with no precompiled
  equivalent**: `Template::Inline` from a string built at run time (an inline
  template whose source is not a static literal), `render_in` of a component
  defined by `Class.new(ViewComponent::Base) { erb_template "…" }` in a test
  (the sandbox's anonymous components), and the `Coverage`-mode arm
  (`template.rb:170-172`). Tests that build components anonymously port with a
  named fixture component where the assertion survives, and park as `it.skip`
  under `PERMANENT-SKIP:` citing the actionview section otherwise.
- **`CacheDigest`'s Prism walk** (`cache_digest.rb:160-470`) parses compiled
  Ruby to find the components a template renders. trails' compiled source is
  TS; the build step already knows every `render(new X(...))` site
  (`renderSite`, `build-views.ts:1076`), so `view-component-cache-digest` reads
  dependencies from the build's component map and receipts the Prism calls
  `@missingRailsCall parse — PERMANENT`, as `Template#spot` does.
- **haml and slim generators** (`lib/generators/view_component/{haml,slim}/`):
  trails registers neither handler.
- **rspec generator and `system_spec_helpers.rb`**: trails tests run on
  Vitest (CLAUDE.md, "System testing runs on Vitest"); the test_unit
  generator emits a Vitest file instead.
- **`lib/docs/`, `lib/yard/`, propshaft support** (`engine.rb:51-84`):
  documentation tooling and an out-of-scope asset pipeline (CLAUDE.md,
  "importmap-rails and propshaft are out of scope").
- **`test/script/`, `test/isolated/`, `docs_rake_task_test.rb`**: release and
  benchmark scripts for the gem repo itself.

**Previews are in scope** (`view-component-previews`), after core: they are
what a JavaScript developer coming from Storybook looks for.

## Non-goals

- **A React/JSX component model:** the operator direction is a faithful port
  of ViewComponent, not a new component system.
- **Runtime template compilation in production:** ruled out repo-wide by the
  actionview precompile section.
- **Primer or any component library built on ViewComponent:** consumers, not
  dependencies; a separate RFC if wanted.

## Alternatives considered

- **Compile at first render with `new Function`:** keeps
  `compile_to_component` line for line, but reintroduces the eval pipeline the
  operator ruled out, and loses `tsc` checking of template bodies.
- **Require every component to define `call()` in TS (no sidecars):** no
  compiler at all, but drops the gem's main feature and every sidecar test.
- **A separate component template format:** invented surface; `.tse` is
  trails' ERB.

## Rollout

1. Setup: `view-component-vendor-and-package`.
2. Core:
   - `view-component-config-and-errors`
   - `view-component-base-rendering`
   - `view-component-test-helpers`
   - `view-component-build-views-sidecars`
   - `view-component-template`
   - `view-component-compiler`
   - `view-component-engine`

   After phase 2, `render(new XComponent(...))` renders a sidecar template in a
   booted app.

3. Features:
   - `view-component-inline-template`
   - `view-component-slots` and `view-component-slot-types`
   - `view-component-collection`
   - `view-component-translatable`
   - `view-component-cacheable` and `view-component-cache-digest`
   - `view-component-serializable`
4. Test files: the `*-test` and `*-tests` stories in the test table (§3), and
   `view-component-system-test-helpers`.
5. Tooling: `view-component-component-generator`,
   `view-component-auxiliary-generators` and `view-component-previews`.

**Launch.** The operator has a pre-launch scope freeze. This RFC ships in the
launch only if phases 1–2 and the slots, slot-types and collection stories
are done by the time core Devise (RFC 0273) is; otherwise it is the first
post-launch item. It does not displace any Devise story.

## Verification

- `pnpm parity:api` lists `view-component` at 100% of the scored surface,
  with the Scope §5 exclusions as `PERMANENT` receipts or unported-files rows.
- `pnpm parity:test` counts the sandbox suite (813 Ruby tests in 45 files,
  `components/`, `generators/` and `initializers/` included) and reaches every test not parked `PERMANENT-SKIP:` under §5.
- A trails app generated with `trails new` and `trails g component UserCard
user` renders `render(new UserCardComponent({ user }))` from a sidecar
  `.tse` after `trails build`, and `tsc` rejects a misspelled constructor
  option at the render site.

## Open questions

1. **Component templates and the precompile step (operator ruling needed).**
   Design §2 proposes that `build-views` walks `app/components` and emits
   component stand-ins into the same `.trails/views/` tree, typed against the
   component class, with `compile_to_component` loading them by awaited
   `import()`. Alternative: a separate `build-components` step and
   `.trails/components/` tree. Recommendation: the same step, since it already
   owns handler dispatch, source maps and the loader's path rule. This blocks
   `view-component-build-views-sidecars`, `view-component-template` and
   `view-component-compiler`.
2. **Launch inclusion.** Rollout's rule (ships only if ready with core
   Devise) is the operator's stated direction; confirm before `active`.
3. **The pin's authority.** `view_component` is not in Rails' Gemfile.lock;
   this RFC admits 4.25.0 as warden's RFC 0220 admitted 1.2.9.

## Changelog

- 2026-12-08: initial RFC
- 2026-12-08: kebab-case sidecar names; split caching into cacheable,
  cache-digest and cacheable-test stories; per-story package attribution
- 2026-12-08: review fixes. Sequencing: test-helpers comes before compiler,
  and template depends on build-views. Every test file has an owner (813 tests
  in 45 files). Oversized stories are split by range. Engine parts each have
  an owner. Build-step work has a single owner (inline emission in
  inline-template, slot interface in slot-types).
