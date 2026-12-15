---
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
title: "Zeitwerk feels native in JS: trails as a Vite SSR plugin, one import graph, bundler-driven reload"
status: active
created: 2026-12-08
updated: 2026-12-09
owner: "@deanmarano"
packages:
  - trailties
  - zeitwerk
  - ruby-compat
  - vite-trails
  - vite-plugin-trails
  - website
  - vite-assets
  - trails-tsc
  - activerecord-cli
  - rackup
  - activesupport
  - activerecord
  - actionpack
  - scripts
clusters:
  - plugin
  - graph
  - reload
  - build
  - typed-index
  - eager-load
  - rails-api
related-rfcs:
  - "0213-zeitwerk-build-time-autoloader"
  - "0235-hotwire-via-vite"
  - "0224-aot-boot-files"
  - "0258-ship-compiled-javascript"
  - "0142-trailties-surfaced-deviations"
priority: 3
---

# RFC 0286 — Zeitwerk feels native in JS: trails as a Vite SSR plugin, one import graph, bundler-driven reload

## Summary

The Zeitwerk port (`packages/zeitwerk`, RFC 0213) is faithful, and it stays as
it is. What feels foreign to a JS developer is the wiring around it: two
lambdas in `config/environment.ts`, a file-system walk in development against
a generated table in a build, a reload that re-imports files under a query
string, and a second process for assets.

This RFC proposes one change of host. In development and in a build, a trails
application is loaded by Vite. A plugin mounts the Rack app as dev-server
middleware and loads application code through Vite's module runner
(Environment API), so Vite's module graph is the application's graph:

- `import.meta.glob` supplies the imports the loader uses;
- the `loader.importer` / `setLoadImporter` lines leave `config/environment.ts`
  and the `trails new` template;
- a file change reaches Zeitwerk's `on_unload` / `on_load` through Vite's hot
  update, and module invalidation replaces the `?zeitwerk=N` re-import;
- `vite build` emits client assets and a server entry per target, and the
  built server runs with no Vite installed.

The Rails-facing API does not change: `Trails.autoloaders`, `autoload_lib`,
inflections, `collapse`, `ignore`, `do_not_eager_load`, `on_load`,
`on_unload`. It configures the graph the plugin builds.

**Nothing here is decided.** The direction reverses a ruling made on
2026-11-13, and one item reverses a second. Both are open questions, listed
first. The RFC stays `draft`, and no story is promoted before the rulings its
phase names (§ "Rollout").

## Open questions for the operator

1. **`trails server` starts Vite. This reverses a ratified ruling.** Root
   `CLAUDE.md` § "importmap-rails and propshaft are out of scope; JavaScript is
   served by Vite (`vite_rails`)", ruled 2026-11-13 (RFC 0235, trails#10053),
   says:

   > `trails server` serves the Rack app through rackup's Node handler and
   > never starts Vite. `vite_trails.proxy` inserts `DevServerProxy` at
   > position 0 when `ViteAssets.isRunProxy()` (`vite_rails/engine.rb:6-8`),
   > and the generated `bin/dev` runs `Procfile.dev` (`web:` plus
   > `vite: bin/vite dev`), as Rails 8's jsbundling layout runs it through
   > foreman.

   and

   > Both packages handle only the app's browser assets. trails' toolchain
   > uses of Vite (vitest, trailties' test-only `trailsPlugin`, the website
   > build) never import them, and they never import those. An ESLint
   > `no-restricted-imports` boundary enforces this.

   and

   > `trailsPlugin` (Rack-inside-Vite) and `server/dev-server.ts` remain only
   > as `@internal` test infrastructure.

   RFC 0235 made that switch deliberately, as "the faithful port" of the
   vite_rails topology (its § "Runtime topology", story
   `vite-trails-dev-server-topology`, trails#10406). Before it, `trails server`
   did run the Rack app inside Vite, through the same `trailsPlugin`. So this
   is a return to the earlier topology, one step further: the earlier one
   loaded application code with Node and only served HTTP through Vite.

   Proposed replacement wording, if ruled yes:

   > In development `trails server` runs Vite in process, through
   > `@blazetrails/vite-plugin-trails`: the plugin loads the application
   > through Vite's module runner and mounts it as dev-server middleware, so
   > one process serves the Rack app and its assets. The generated app has no
   > `Procfile.dev` and no `bin/dev`. A built application never loads Vite:
   > `vite build` writes client assets and a server entry, and the entry runs
   > on rackup or a platform adapter. The vite_rails topology stays ported and
   > selectable: with `ViteAssets.isRunProxy()` true and the plugin's server
   > mode off, `vite_trails.proxy` inserts `DevServerProxy` and `bin/vite dev`
   > runs Vite in its own process. This is a deliberate deviation from
   > vite_rails' two-process model.

   and, for the boundary:

   > `@blazetrails/vite-assets` and `@blazetrails/vite-trails` handle only
   > the app's browser assets, and remain ports of their gems.
   > `@blazetrails/vite-plugin-trails` is the one package that hosts a trails
   > application in Vite; it may import both, and no framework package
   > imports it. vitest and the website build still import none of the three.
   > An ESLint `no-restricted-imports` boundary enforces this.

   Options: (a) yes, as proposed; (b) yes for build only, leaving development
   on the two-process model and dropping server mode and its reload work;
   (c) no. The import graph, and with it the boilerplate, does not turn on
   this question: Phase 1 runs under all three. § "What each ruling changes"
   lists the stories each answer keeps. **Recommendation:** (a), now that
   `vite-ssr-runner-spike` has run with no gating point failed
   (§ "Phase 0 findings"), with open question 7 answered (c) so that a
   deployed Node application keeps loading as it does today. The costs are in
   § "Risks". **Ruled (a) by the operator on 2026-12-10** (trails#11337).

   **Amended by the operator on 2026-12-11: server mode is a second supported
   way to run, not the default.** The vite_rails two-process topology stays
   the generated default: `trails server` never starts Vite unless the app
   turns the plugin's server mode on, and `trails new` still writes `bin/dev`
   and `Procfile.dev`. Server mode is opt-in through a `trails new` flag, and
   both topologies are tested. Replacement wording for the first and third
   bullets (the boundary bullet stands as proposed above, with the package
   name from open question 4):

   > In development, `trails server` serves the Rack app through rackup's Node
   > handler and does not start Vite; the generated `bin/dev` runs
   > `Procfile.dev` (`web:` plus `vite: bin/vite dev`) and
   > `vite_trails.proxy` inserts `DevServerProxy`, as vite_rails does. This
   > is the default. An application may instead turn on the server mode of
   > `@blazetrails/vite-plugin-trails`: `trails server` then runs Vite in
   > process, loads the application through Vite's module runner and mounts
   > it as dev-server middleware, so one process serves the Rack app and its
   > assets. Both topologies are supported and tested. A built application
   > never loads Vite.

   and

   > `trailsPlugin` and `DevServer` live in `@blazetrails/vite-plugin-trails`
   > as supported API, not test infrastructure.

2. **`config.eager_load`.** `packages/trailties/CLAUDE.md` § "The application
   loader is Zeitwerk" rules that `setup_main_autoloader` and
   `setup_once_autoloader` "each end with an awaited `eagerLoad`, whatever
   `config.eager_load` says". The brief for this RFC proposed restoring
   `config.eager_load`'s Rails meaning "once a build-time graph exists". A
   graph does not by itself make that possible: the ruling exists because
   constant lookup is synchronous and a load is not, and a table of thunks is
   still asynchronous. § "`config.eager_load`" lays out what a graph does make
   possible. Story `non-eager-boot-defers-autoload-to-first-reference` (RFC
   0142, draft) already asks the operator this question, with four parked
   tests behind it. Options: (a) keep the ruling, and re-park those tests
   `PERMANENT-SKIP:`; (b) a non-eager boot loads at the framework's own
   awaited name lookups; (c) (b) plus load-on-demand of string-named
   dependencies recorded in the graph. **Recommendation:** measure first
   (`boot-eager-load-cost-measured`), and choose (a) unless the cost under
   vitest is material. **Ruled (a) by the operator on 2026-12-09**, after the
   measurement in § "`config.eager_load`".

3. **Reload scope.** RFC 0213 open question 1 recommended a whole-loader
   reload and recorded "Needs the owner's confirmation"; § "Reload" there
   explains why reloading one file leaves two generations of a class alive.
   The brief asks for "re-seating the changed class". Options: (a)
   whole-loader, driven by Vite's hot update and re-evaluated through module
   invalidation; (b) only the constants whose modules Vite invalidated, plus a
   documented list of caches the framework must clear. **Recommendation:** (a)
   first, since it is sound by the same argument as today; (b) is story
   `hot-update-reloads-only-the-invalidated-constants`, filed and not to be
   started without a ruling. **Ruled (a), whole-loader, by the operator on
   2026-12-14.** It is what `vite-hot-update-drives-the-reloader` shipped
   (trails#11380); the story for (b) is closed.

4. **Which package holds the plugin.** Options: (a) a new
   `@blazetrails/vite-plugin-trails`, with no Ruby counterpart and not
   enrolled in parity; (b) `@blazetrails/vite-trails`, which is the
   `vite_rails` port, parity-enrolled, and would carry the plugin as extra
   surface; (c) a `@blazetrails/trailties/vite` subpath, where `trailsPlugin`
   lives today, which puts `vite` one import away from a production boot
   (`packages/trailties/test/production-boot.trails.test.ts` forbids it).
   **Recommendation:** (a). **Ruled by the operator on 2026-12-10:** a new
   package, named `@blazetrails/vite-server-trails` rather than
   `vite-plugin-trails` (trails#11337). **Name re-ruled by the operator on
   2026-12-11: `@blazetrails/vite-plugin-trails`**, following Vite's
   convention for Vite-only plugins (<https://vite.dev/guide/api-plugin>: a
   `vite-plugin-` prefix, the `vite-plugin` keyword, and a docs section on
   why it is Vite-only). The plugin uses Vite-only hooks (`configureServer`,
   the module runner, `hotUpdate`, environments), and with server mode
   opt-in (open question 1, amended) its always-on part is the import graph,
   so "server" no longer names it. The package shipped as
   `vite-server-trails` in trails#11337; story
   `vite-server-trails-is-renamed-vite-plugin-trails` renames it.

5. **`Loader#importer` and `setLoadImporter`.** Once no template sets them,
   keep them as a documented seam for a host this plugin does not cover, or
   delete them. Both are `@noRailsEquivalent PERMANENT`. **Recommendation:**
   delete both, after trailmap has moved to the plugin. trailmap's
   `config/environment.ts` calls `setLoadImporter` (RFC 0142 story
   `trailmap-boots-in-process-under-vitest`), so neither can go before that.
   `environment-template-…` stops setting them and
   `importer-seams-are-deleted-once-trailmap-uses-the-plugin` owns the move
   and the deletion. **Ruled by the operator on 2026-12-14: delete
   `Loader#importer`; keep `setLoadImporter` as an internal hook.** The
   shipped plugin calls `setLoadImporter` in server mode to send application
   files through the module runner (`packages/vite-plugin-trails/lib/plugin.ts`),
   so it is no longer a seam for application code but the plugin's own.

6. **What "the ported Zeitwerk library stays untouched" covers.** The brief
   says to keep the library and its parity untouched. Two stories change
   `packages/zeitwerk/lib/core-ext/kernel.ts`'s `_evaluation` and the
   generation bookkeeping in `Loader#unload`. Both are trails-only,
   `@noRailsEquivalent` code with no Ruby counterpart; no ported body, test
   or parity mark changes. The RFC reads "untouched" as that. If it means no
   edit under `packages/zeitwerk` at all, the table seat moves to ruby-compat
   and the two stories grow.

7. **Does the `node` build target replace RFC 0258's compiled tree in the
   default deploy?** The generated `Dockerfile` compiles with `tsc`, runs
   `trails build --no-check` in `dist`, and serves that tree with rackup
   (`packages/trailties/lib/generators/trails/app/templates/Dockerfile.tt:52-61`,
   RFC 0258). Options: (a) the Dockerfile runs `vite build` and serves the
   bundled server entry; (b) both exist and the application chooses; (c) the
   Dockerfile is unchanged, and the server build exists for the targets that
   need one module (Worker, Lambda, Electron), with `node` as an opt-in.
   **Recommendation:** (c). A Node deploy gains nothing from a bundle, and
   (c) keeps a deployed application loading through Node as it does today,
   which removes the "development and production load differently" and
   "Rollup and cycles" risks from the default path.

8. **Who runs the type check in development.** `Procfile.dev`'s
   `types: bin/trails build --watch` rebuilds the views and re-runs the type
   check on every change. Under the plugin the views are rebuilt in the server
   process (§ "trails-tsc"), and nothing runs the check unless asked.
   Options: (a) the plugin never type-checks; the editor's language-service
   plugin and `bin/trails build --watch` do; (b) a plugin option, off by
   default, runs the same check on a `Thread` after a view rebuild; (c) on by
   default. **Recommendation:** (a). A check in the server process competes
   with requests for the one JS thread, and Vite's own convention is that the
   dev server does not type-check.

## Recommendation: decide after Phase 0

This section set the test before the spike ran, and is kept as written so
the result can be read against it. Status: `vite-ssr-runner-spike` has run
and met its half (§ "Phase 0 findings"); `boot-eager-load-cost-measured` has
not, and bears on open question 2 only.

The test was: do not commit to the plugin, or against it, until the two
Phase 0 stories have run. Together they are about 250 lines and change no
behaviour.

- **If the spike shows clean externalization and an acceptable boot time,**
  take the plugin. Its value is mainly the build targets and reload; the
  boilerplate alone does not justify it.
- **If it does not,** leave the development server as it is and take the
  parts that stand alone: the import graph under vitest, which removes the
  boilerplate, and the three typed-index stories. Those are Phase 1 and
  Phase 5, and neither depends on server mode (§ "What each ruling changes").

The case for staying as is, which the spike has to outweigh:

- **It is the faithful port.** RFC 0235 moved `trails server` out of Vite on
  2026-11-13 because a server plus a separate asset process is the vite_rails
  topology. A Rails developer finds `bin/dev`, `Procfile.dev` and
  `DevServerProxy` where they expect them.
- **Development and production load code the same way.** Both import
  application files through Node today. Under the plugin, development goes
  through Vite's transform and production runs a bundle or compiled tree, so
  an order-dependent or cycle bug can appear in one only.
- **No dependency on Vite's Environment API.** Today a Vite major can break
  assets. Under the plugin it can break booting the application in
  development.
- **Reload already works.** The `?zeitwerk=N` resolve hook passed its spike
  under real Node and has tests. It keeps module records per reload, in
  development only.
- **The pain is narrower than it looks.** The importer lines do something
  under vitest only; under `trails server` they change nothing.

The case against the plugin, beyond those:

- **Bundling makes cycle bugs routine.** A Rollup SSR bundle of the framework
  has thrown TDZ once (trails#10324). A bundle as the default build path moves
  that class of bug from a nightly check to an everyday one. Open question 7,
  answered (c), keeps the bundle off the default path.
- **The second-instance risk moves; it does not go.** A framework package the
  runner fails to externalize is evaluated twice, and a workspace-linked
  package is not external by default. An installed one is
  (§ "Phase 0 findings", point 2).
- **Console, runner and rake stay on Node.** Development keeps two hosts, and
  the file-system walk and the generation reload are kept for them.
- **Package-shipped engine models cannot be hot reloaded.** They are external
  to the runner (`package-engine-models-reload`, RFC 0357).
- **Boot cost is measured at one size only.** Vite transforms each
  application file on first import; an 11-file application boots about 0.3 s
  slower (§ "Phase 0 findings", point 7).
- **It is about 6,400 lines** for something that changes nothing a user of a
  production app sees.

What the plugin buys: one import graph where there are five host-specific
ones; one build path for Node, Worker, Lambda and Electron where each example
has a script; a reload that can be tested in process and keeps no old module
records; one development process; and a constant table that follows the file
tree.

## Phase 0 findings: `vite-ssr-runner-spike`

Run on 2026-12-08 against Vite 7.3.1 and Node 26.13, under real Node against
the built `dist` of each package. The test is
`packages/trailties/test/server/vite-runner-spike.trails.test.ts`, five cases,
all passing; its driver and fixture entry are under
`packages/trailties/test/fixtures/vite-runner-spike/`. The application is a
copy of `test/fixtures/boot-app`. The test lands in trails#11319.

**None of the four gating points is a "no".** Each holds under a condition,
listed with it.

| #   | Question                                          | Answer                                                                                     |
| --- | ------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 1   | Boots through `runner.import`, request answers    | Yes, through a substitute entry: `/setting` answers 200 "set at boot"                      |
| 2   | `Trails`, `TopLevel`, `Registry` are one object   | Yes for installed packages by default; workspace-linked ones need `resolve.external: true` |
| 3   | A changed model does not re-run the entry         | Not by default; yes with `hotUpdate` returning `[]`, or runner `hmr: false`                |
| 4   | Invalidate, reload, new classes, old ones freed   | Yes, with `Loader#importer` routed through the glob table                                  |
| 5   | A `?N` URL evaluates again through the runner     | Yes                                                                                        |
| 6   | The same plugin serves a virtual module to vitest | Yes                                                                                        |
| 7   | Cold boot, runner against plain Node              | About 0.3 s slower on `examples/twitter-clone`                                             |

### 1. Boot

`environment.runner.import("/config/spike-entry.js")` on the server
environment boots the application, and a request through rackup's Node
handler, mounted on `server.middlewares`, answers 200.

The entry is not `config/environment.ts` as it stands. A generated
`environment.ts` sets each loader's `importer` to the host's `import`, so the
loader would seat classes Node loaded rather than the runner's copies (point
4's first condition). The spike's entry is `environment.ts` with that
`importer` pointed at the glob table: it imports `application.ts` and calls
`initializeBang()`. `config/environment.ts` cannot be booted through the
runner unchanged; `environment-template-…` and
`plugin-loads-app-code-through-the-module-runner` own that change.

The request did not go through `trailsPlugin` itself. `trailsPlugin({ app })`
takes an application that has already booted, and `DevServer` creates the Vite
server after boot (`packages/trailties/lib/server/dev-server.ts`). Under this
RFC Vite exists first and boots the application, so the plugin has to build
its handler after the runner import. The spike mounts the same
`handler.service(req, res)` middleware by hand.
`vite-plugin-trails-package-promotes-trails-plugin` owns that change.

### 2. Identity and `external`

With `resolve: { external: true }` on the server environment, `Trails`,
`TopLevel` and `Registry` inside the runner are the objects the host process
imported, and so is an installed package (`yaml`). Application files under the
root are still transformed by Vite.

Without it the boot fails. Every `@blazetrails/*` package in this repository is
workspace-linked, Vite inlines a linked package by default, and the framework
is evaluated a second time from `lib/*.ts`: the run died in
`packages/trailties/lib/trails.ts` with `Trails.application` null. A plugin
`resolveId` that answered `{ id, external: true }` for `@blazetrails/*` was
also tried and did not externalize them (the three identities were false, the
request answered 500, and boot took 14 s). Why was not investigated.

**Installed from the registry, Vite's default is enough.** The same driver
was run in a standalone directory outside the workspace, against the published
`0.1.0-alpha0.8` packages (the `alpha` dist-tag) and Vite 7.3.8. With no
`external` setting at all, the three singletons and `yaml` are shared, the
request answers 200, and points 3 to 5 give the same results as in the
workspace. So a generated application needs no `external` setting; the
workspace does, for `examples/` and the framework's own tests. `external:
true` also passes there. This run is by hand and is not in the test, which
would otherwise need the network.

Not tested: an `external` list narrower than `true` for the workspace case.
`true` also externalizes an application dependency that needs a Vite
transform, which matters only where the setting is used.

### 3. The entry on a changed file

Left alone, Vite answers a changed `app/models/application-record.ts` with a
full reload: the runner imports the entry again, and
`Trails.application.initializeBang()` raises "Application has been already
initialized". Either of these stops it, and the entry stays evaluated:

- the plugin's `hotUpdate` returns `[]` for the server environment;
- the runner is created with `hmr: false`.

Use the first. The plugin needs `hotUpdate` anyway to feed the file watcher
(§ "Reload"), and it is scoped to one environment.

The watcher needs an ignore list. Without one, `hotUpdate` fired for
`log/development.log` and `tmp/local_secret.txt` during boot. The patterns
have to be anchored at the application root: `**/tmp/**` matched the whole
application when its root sat under a directory named `tmp`, and silenced
every event.

### 4. Invalidation and reload

After the edit, the spike invalidates each module under `app/` in the
environment's module graph and in `runner.evaluatedModules`, then calls
`Trails.application.reloader.reloadBang()`. The result:

- `TopLevel.Post` is a new class, and it is the class the runner's module
  exports.
- Its superclass is a new `ApplicationRecord` carrying the edit, so a static
  importer binds the new module.
- No module id contains `zeitwerk=`.
- The entry ran once.
- The old `Post` and the old `ApplicationRecord` are collected (a `WeakRef`
  each, read after `gc()`).

Zeitwerk needed no change. The fixture entry sets the existing
`Loader#importer` to look the path up in the glob table.

Two conditions:

- **The loader must import through the runner.** With the importer left
  unset, Node loads each `.ts` file itself, and the class the loader seats is
  not the class the runner's module exports. The application still answers
  200, so nothing reports the second copy.
- **A path the table misses must go to the host's `import`.** Engine files
  shipped in a package (`ActionMailbox::InboundEmail`) are not under the
  application root. Sending them through the runner's own dynamic `import`
  failed the eager load with `NameError: uninitialized constant
ActionMailbox::InboundEmail`. The fixture passes the host's `import` in for
  them. This is the same boundary `package-engine-models-reload` (RFC 0357)
  describes.

The run shows two reloads, and both are accounted for. The first is the
`reloadBang()` above. The second comes later, from the spike's last request:
the spike had added two files by then, ActiveSupport's own
`FileUpdateChecker` saw them, and the `Reloader` middleware reloaded before
serving, as Rails does. Under plain Node, with no later request, the same
`reloadBang()` reloads once. That second reload ran with no invalidation, so
the loader seated the classes the runner already held, which is what
`vite-hot-update-drives-the-reloader` exists to prevent: the plugin's watcher
replaces `FileUpdateChecker`, and invalidation happens inside the reload.

Not tested: whether invalidating on the server side alone is enough.

### 5. A fresh-URL load

`runner.import("/config/counter.ts?1")`, then `?2`, then `?2` again evaluates
the file twice: a new query string is a new evaluation and a repeated one is
cached. That is the behaviour `rbFLoad` needs (`packages/ruby-compat/lib/load.ts:207-209`).
The spike called the runner directly with a root-relative URL; it did not
call `rbFLoad` with `setLoadImporter` pointed at the runner.

A file added after boot (`app/models/tag.ts`) appears in the glob table on the
next import of `virtual:trails/autoload`, without the entry running again.

### 6. Vitest

A `vitest.config.mjs` listing the same plugin makes `virtual:trails/autoload`
importable from a test file, with the glob resolved against the vitest root.

### 7. Reported, not gated

Cold boot of `examples/twitter-clone` (11 application files) in development,
on a host at load average 25:

| Host                          | Runs | Boot             |
| ----------------------------- | ---- | ---------------- |
| Plain Node, warm file cache   | 4    | 2.15 s to 2.29 s |
| Runner, `external: true`      | 3    | 2.44 s to 2.55 s |
| `createServer`, added to that | 3    | about 0.04 s     |

The sample is small and the host was busy. It does not show how the cost grows
with the number of application files.

HTTP ownership: the spike ran Vite in middleware mode with a `node:http`
server it created, which is the shape of rackup's Node handler owning the
socket. That keeps `trails server` on `Rackup::Server` and `config.ts`, so
server blocks are still awaited before the handler binds. It ran with
`ws: false` and served no client asset, so it says nothing about the client
HMR socket, which is what the RFC 0142 vite-plugin-ruby story needs.

### What the findings changed in this RFC

- § "Recommendation": the spike's half of the condition is met. Boot cost at
  this size is small, and externalization is clean: by default for installed
  packages, with `external: true` for workspace-linked ones.
- § "The plugin": the `external` rule and the boot-time identity check, and
  the handler built after the runner import. Stories
  `vite-plugin-trails-package-promotes-trails-plugin` and
  `plugin-loads-app-code-through-the-module-runner` carry them as criteria.
- § "The import graph": the fallback to the host's `import` for a path
  outside the application root, in `import-meta-glob-supplies-the-autoload-imports`.
- § "Reload": `hotUpdate` returns an empty list, the watcher's ignore list is
  anchored at the root, and both module graphs are invalidated, in
  `vite-hot-update-drives-the-reloader`.
- § "Risks": boot cost and the second instance are restated with what was
  measured.

## Corrections to the brief

The brief's observations were checked against the code. Most hold. These do
not, or need a qualifier.

- **Development does not run through a bundler today.** `bin/trails server`
  runs under Node, the Rack app is served by rackup's Node handler, and
  application code is imported by Node. So the `importer` lines change
  nothing there: the package's `import()` and the application's are the same
  graph. They matter under vitest only
  (`packages/zeitwerk/CLAUDE.md` § "`Module#autoload` is a build step").
  A "Vite plugin step in dev" therefore needs open question 1 first.
- **Not every example carries the lines.**
  `examples/browser-sqlite/config/environment.ts` is three lines with no
  importer: it runs in `@blazetrails/browser-runtime`. `twitter-clone`,
  `chatter` and `electron-writebook` carry them.
- **A built app that reloads leaves the generated table.** `Loader#reload`
  sets `this.manifest = null` (`packages/zeitwerk/lib/loader.ts:240`), and
  `_evaluation` uses an `imports` thunk only while `_generation === 1`
  (`core-ext/kernel.ts:73`). So there are three paths, not two.
- **The forced eager load has one exception already.**
  `config.deferBootEagerLoad` (`packages/trailties/lib/application/finisher.ts:121`,
  set by `tasks/zeitwerk.ts:31` for `zeitwerk:check`) skips the main loader's.
- **`constants.generated.d.ts` exists and almost nothing reads it.** The
  generated `tsconfig.json` does not include `.trails/autoload`
  (`packages/trailties/lib/generators/trails/app/templates/tsconfig.json.tt`);
  only `examples/electron-writebook/tsconfig.json:38` does. `constGet` returns
  `unknown` (`packages/ruby-compat/lib/variable.ts:356`); only `constantize`
  and `safeConstantize` are typed by `ConstantTable`
  (`packages/activesupport/lib/inflector.ts:188-196`). And
  `bin/trails build --watch` writes the autoload artifacts once at start
  (`packages/trailties/lib/commands/build.ts:74`), so the table goes stale as
  files are added.
- **Association typing has an index of its own.** The type virtualizer builds
  a `modelRegistry` of class short name → file
  (`packages/activerecord-cli/lib/type-virtualization/transitive-extends-walker.ts:39-71`)
  and resolves `hasMany("comments")` through it (`auto-import.ts:27`). It
  does not read the constant table, and a short name cannot tell `Admin::User`
  from `User`.
- **"Re-seating the changed class" alone is unsound.** See open question 3.

## Motivation

`trails new` writes this `config/environment.ts`
(`packages/trailties/lib/generators/trails/app/templates/config/environment.ts.tt`):

```ts
Trails.autoloaders.each((loader) => {
  loader.importer = (url) => import(url);
});
setLoadImporter((url) => import(url));
```

Rails' `config/environment.rb` is two statements. The lines exist because a
host with a module graph of its own, vitest, would otherwise seat a second
instance of every class (story
`zeitwerk-seats-a-second-module-instance-under-vitest`, trails#9683, and
`setLoadImporter`, trails#10221). They are plumbing a bundler plugin should
do.

Application files already name each other with ES imports:
`examples/browser-sqlite/app/models/post.ts` imports `ApplicationRecord`. What
the loader adds is the name → class route (`hasMany("comments")` → `Comment`),
the eager load, the file contract and reload. A JS developer expects the
bundler to own the graph those run over.

Today there are several graphs:

| Host                           | Names come from        | Files are imported by                       | Reload                               |
| ------------------------------ | ---------------------- | ------------------------------------------- | ------------------------------------ |
| `trails server`, console, rake | file-system walk       | Node `import(url)`                          | `?zeitwerk=N` + Node resolve hook    |
| vitest                         | file-system walk       | the app's `importer` lambda                 | not exercisable (RFC 0213)           |
| `trails build` output          | `manifest.json`        | `imports.generated.js`, `boot.generated.js` | falls back to the walk and URLs      |
| Worker, Lambda (`examples/`)   | `manifest.json`        | the above, bundled by a per-example script  | none                                 |
| browser (`browser-runtime`)    | walk over a virtual fs | `import()` of blob URLs                     | its own `registerGenerationalLoader` |

Reload needs a Node resolve hook (`module.registerHooks`,
`packages/ruby-compat/lib/process-adapter.ts:1139-1157`), keeps every
generation's module records for the life of the process, and cannot be
exercised under vitest (RFC 0213 § "Reload"). Each deploy target in
`examples/` has its own bundling script (`examples/cloudflare-worker/bundle.mjs`,
`examples/serverless-lambda/bundle.mjs`, `bundle-vite.mjs`). And development
needs two processes and a `Procfile.dev` (`web: bin/trails server`,
`types: bin/trails build --watch`, plus `vite: bin/vite dev` from
`packages/vite-trails/templates/Procfile.dev`).

## Design

### The plugin

`@blazetrails/vite-plugin-trails` (open question 4) exports `trails()`, added
to the generated `vite.config.ts`. It has two parts. The import graph, item 4
below, is always on and is all the plugin does under vitest. **Server mode**,
items 1 to 3, is an option, off by default; `trails-new-app-…` adds the
`trails new` flag that turns it on (§ "Rollout"). The four things:

1. **Defines a server environment** (Vite's Environment API,
   `createRunnableDevEnvironment`), whose module runner evaluates application
   code in the `trails server` process. Framework packages are external to
   it, so `Trails`, `TopLevel` and `Registry` are the same objects the CLI
   holds. Vite externalizes an installed package by default and inlines a
   workspace-linked one, so the plugin sets `resolve.external: true` on the
   server environment when the framework resolves outside `node_modules`,
   and otherwise leaves Vite's default. After the entry loads it compares the
   `Trails` the runner saw with its own and raises if they differ, because a
   second instance otherwise serves requests without a sign
   (§ "Phase 0 findings", points 2 and 4).
2. **Loads the application through the runner.** It imports
   `config/environment` with `runner.import`, where today `ServerCommand`'s
   `require APP_PATH`
   (`vendor/rails/v8.0.5.2/railties/lib/rails/commands/server/server_command.rb:139`)
   reaches it through Node.
3. **Mounts the Rack app as dev-server middleware**, forwarding upgrade
   requests, which is what `trailsPlugin` does now.
4. **Serves the import graph** as a virtual module (§ "The import graph").

**`trailsPlugin` and `DevServer` are promoted, not replaced.**
`packages/trailties/lib/server/vite-plugin.ts` already bridges a Rack app into
Vite's `configureServer` and already forwards WebSocket upgrades past
`vite-hmr`; `server/dev-server.ts` is already a registered Rackup handler
(`Handler.register("vite", DevServer)`, story
`vite-dev-server-is-a-rackup-handler`, trails#9725). Both move to the new
package and lose `@internal`. One thing changes: the plugin takes an entry to
load through the runner, where it takes a built `app` today, so it builds its
Rack handler after the runner import and not when it is constructed. So `trails
server` keeps Rails' shape, `Rackup::Server` picking a handler, and
development picks `vite` where it picks `node` now; `-u node` still serves
with no Vite.

**Client assets come from the same server.** The app's client environment
keeps `vite-plugin-ruby` and `config/vite.json`, so `ViteTrails::TagHelpers`
and `ViteAssets::Manifest` are unchanged. Story
`dev-server-embedded-vite-is-taken-over-by-vite-plugin-ruby` (RFC 0142) is the
known conflict, `vite-plugin-ruby` taking the port and base.
`plugin-serves-client-assets-from-the-trails-server` does that work for
server mode and does not depend on the 0142 story, whose criteria ask for
the proxy shape (§ "Existing stories this RFC touches").

**The vite_rails path stays.** `DevServerProxy`, `vite_trails.proxy` and
`ViteAssets.isRunProxy()`
(`vendor/vite_ruby/v3.11.1/vite_rails/lib/vite_rails/engine.rb:6-8`) are not
edited. An app that wants Vite in its own process turns the plugin's server
mode off and runs `bin/vite dev`; `vite:install` still writes the
`Procfile.dev` line for it.

**Plain-Node hosts need nothing.** `trails console`, `runner`, rake tasks and
`db:*` load the application with Node, where the package's `import()` and the
application's agree. They keep the file-system walk and the generation
reload (`reload!` in a console).

### The import graph

The plugin resolves `virtual:trails/autoload`. Its body is `import.meta.glob`
over the loaders' root directories and the files a boot loads by path, read
from the configured application:

```js
export const autoload = import.meta.glob(["/app/models/**/*.{ts,js}", "/lib/**/*.{ts,js}"]);
export const boot = import.meta.glob(["/config/initializers/**/*.{ts,js}", "/config/routes.ts"]);
```

- The patterns come from `Trails.autoloaders`' `dirs` and from the paths
  `buildAutoload` already collects for `boot.generated.js`
  (`packages/trails-tsc/lib/build-autoload.ts:123-132`). The module is loaded
  after `config/application`, so the configuration is known.
- One path-keyed table replaces three seams: `Loader#imports` (keyed by
  cpath), `Loader#importer`, and `setLoadImporter`. `registerCompiledFiles`
  (`packages/ruby-compat/lib/load.ts:62`, RFC 0224) is already a path → thunk
  table, and `loadIseqEval` already prefers it. Zeitwerk's `_evaluation`
  reads the same table.
- A path the table does not hold goes to the host's own `import`, never to
  the runner's. Those are files outside the application root: a
  package-shipped engine's models, which are external like the package they
  ship in (§ "Phase 0 findings", point 4).
- A file that is added or removed changes the glob's result, and Vite
  invalidates the virtual module. That is what makes the table safe to use in
  development, where RFC 0213 rejected `imports.generated.js` as stale.
- The plugin's `transform` prepends `import "virtual:trails/autoload"` to the
  application's `config/environment`, so the file itself carries no wiring.
  This is the one injected line, and it is the reason the template can lose
  five. Under vitest the same plugin, from the same `vite.config.ts`, does the
  same thing.

**Names still come from the walk.** A cpath depends on `collapse`, `ignore`,
inflections and custom namespaces, so it is computed by the ported walk in
development and test, and read from `manifest.json` where there is no file
system. The brief asked for "one manifest everywhere". This RFC unifies the
imports and leaves the names with RFC 0213's rule, "one code path with two
callers", because the runner process has both the configuration and a file
system, and a manifest written ahead of that would need a second boot to
compute.

### Reload

Rails' development reload is: a file watcher marks the application updated,
the next request runs the reloader, `class_unload!` runs
`ActiveSupport::Dependencies.clear`
(`vendor/rails/v8.0.5.2/activesupport/lib/active_support/dependencies.rb:70-80`),
which calls `autoloader.reload` (`vendor/zeitwerk/v2.7.3/lib/zeitwerk/loader.rb:233`),
which runs `on_unload` for each constant (`loader/config.rb:270`), and the
eager load afterwards runs `on_load` (`loader/config.rb:247`,
`loader/callbacks.rb:9`). trails ports all of it
(`packages/trailties/lib/application/finisher.ts:268-320`).

Under the plugin two pieces change, and both are outside the ported bodies:

- **Who notices the change.** The plugin's `hotUpdate` hook for the server
  environment feeds an object with `ActiveSupport::FileUpdateChecker`'s
  interface (`updated?`, `execute`, `execute_if_updated`), set as
  `config.file_watcher`. Vite already watches the tree, so no second watcher
  runs. The reload still happens on the next request, inside the reloader,
  as in Rails.
- **How a file is evaluated again.** Before the loader's `setup` runs for
  the new generation, the plugin invalidates the modules under the reloadable
  roots, in the environment's module graph and in the runner. The loader then imports through the same glob thunk
  and gets a fresh evaluation. No `?zeitwerk=N`, no Node resolve hook, and
  the runner drops the old module objects.

`on_unload` and `on_load` fire from `Loader#unload` and
`on_file_autoloaded` exactly as now. "Server-side HMR mapped onto
`on_unload` / `on_load`" is this chain: hot update → reloader → `reload`.

The plugin must stop Vite's default for a server environment, a full reload
that re-runs the entry: that would call `Trails.initialize()` twice. Its
`hotUpdate` returns an empty list for the server environment
(§ "Phase 0 findings", point 3). The watcher ignores `log/`, `tmp/`,
`storage/` and `.trails/` by patterns anchored at the application root.

A changed file outside the autoload roots (an initializer,
`config/application.ts`) needs a restart in Rails and needs one here.

Package-shipped engine files (`ActiveStorage::Blob`) are external to the
runner and cannot be invalidated. Story `package-engine-models-reload` (RFC
0142, draft) owns that case and is unchanged.

### Build

`vite build`, which `bin/vite build` and `assets:precompile` already run for
client assets, builds two environments.

- **Client:** as today, through `vite-plugin-ruby`.
- **Server:** an entry per target, with the virtual module's globs expanded
  to literal imports, so a bundler sees every edge. The plugin runs
  `buildAutoload`'s boot and walk in `buildStart` and embeds `manifest.json`
  and the precompiled views, as `.trails/entry.generated.js` and
  `boot.generated.js` do now.

| Target              | Output                                         | Replaces                                      |
| ------------------- | ---------------------------------------------- | --------------------------------------------- |
| `node`              | a server entry run by rackup; deps external    | nothing by default (open question 7)          |
| `cloudflare-worker` | one module with a `fetch` export, no externals | `examples/cloudflare-worker/bundle.mjs`       |
| `serverless-lambda` | a handler module                               | `examples/serverless-lambda/bundle.mjs`       |
| `electron`          | a main-process entry                           | `examples/electron-writebook`'s build scripts |

**Production never depends on Vite.** The built entry imports no `vite`, the
plugin package is a `devDependency`, and
`packages/trailties/test/production-boot.trails.test.ts` keeps holding that.
A Kamal deploy still ends in rackup serving a compiled tree (RFC 0258), and
the generated `Dockerfile` is unchanged unless open question 7 is ruled (a).
`trails build` remains the command for views, the type check and OpenAPI, and
its `.trails/` artifacts stay for hosts that do not bundle.

### trails-tsc

`@blazetrails/trails-tsc` does three jobs today, all reached through
`bin/trails build` (`packages/trailties/lib/commands/build.ts`). The plugin
changes who calls each in development and replaces none of them.

| Job                 | What it writes                                                 | Development today                  | Under the plugin                                                            |
| ------------------- | -------------------------------------------------------------- | ---------------------------------- | --------------------------------------------------------------------------- |
| Precompile views    | `.trails/views/<path>.js` per `.tse` file (`buildViews`)       | `types: bin/trails build --watch`  | the plugin calls `watchViews` in the server process                         |
| Autoload artifacts  | `.trails/autoload/`, `boot.generated.js`, `entry.generated.js` | written once when the watch starts | not read in development; `constants.generated.d.ts` kept live by the plugin |
| Type check, OpenAPI | nothing at run time                                            | the same watch process             | not run by the plugin (open question 8)                                     |

- **Application TypeScript is not compiled by trails-tsc in development,
  now or under the plugin.** Node strips types today; Vite's transform does
  under the plugin. The type virtualizer
  (`packages/activerecord-cli/lib/type-virtualization/`) synthesizes `declare`
  members and type imports for the checker, so it has nothing to add to
  either.
- **Views stay precompiled by `buildViews`.** Root `CLAUDE.md` § "Templates
  are precompiled" rules that a `.tse` file is compiled ahead of its render
  into `.trails/views/`, through `virtualizeTse` and `tsc`, with a source map
  back to the template. The plugin calls the same `watchViews`
  (`packages/trails-tsc/lib/watch-views.ts:19`) from `configureServer`, so a
  changed view is rebuilt with no second process. A Vite `transform` for
  `.tse` is under § "Alternatives considered".
- **A template module is still imported by Node.** `Template#compile` loads
  `.trails/views/<path>.js` under a URL no earlier load used, the `rbFLoad`
  shape, and that path is not in the glob table, so it takes the host's
  `import` like any other path the table does not hold. That is safe because
  the module's imports of application code are type-only
  (`packages/trails-tsc/lib/plugins/tse.ts:163`, `:354`) and are erased; a
  runtime import of an application file from a view module would seat a
  second copy, and `trails-new-app-runs-on-trails-server-alone` asserts there
  is none. `.trails/` is on the watcher's ignore list, so a rebuilt view does
  not look like a changed application file. The spike also showed a fresh
  query string evaluates again through the runner (§ "Phase 0 findings",
  point 5), should a later change need view modules there.
- **A build is unchanged.** `vite build`'s server environment calls
  `buildAutoload({ views: true })` in `buildStart`, the function
  `trails build` calls, and `trails build` keeps the type check and OpenAPI.
  `bin/trails build --watch` stays for an application that wants the check
  running.

### The typed name index

Three gaps, from § "Corrections to the brief":

- The plugin writes `constants.generated.d.ts` when the server starts and
  when a file is added or removed, and the generated `tsconfig.json` includes
  it.
- `constGet(TopLevel, "Post")` gets an overload typed by `ConstantTable` for
  a literal name on the `TopLevel` receiver. A nested receiver
  (`constGet(Admin, "User")`) stays `unknown`: the table is keyed by full
  cpath and a receiver's path is not a type.
- The type virtualizer resolves an association's class name through the
  constant table, with `compute_type`'s candidate order
  (`vendor/rails/v8.0.5.2/activerecord/lib/active_record/inheritance.rb:255-261`),
  where it uses a short-name registry now.

### `config.eager_load`

Open question 2. What a graph changes and what it does not:

- **It does not make first-reference loading possible.** `constGet` is
  synchronous, and a thunk is a promise.
- **It may make the cost visible.** Under vitest each test file boots the
  application in its own module graph and imports every managed file. Rails'
  `test.rb` sets `eager_load = ENV["CI"].present?` so that one test loads what
  it touches. Whether that cost is material is unmeasured.
- **Option (b): load at awaited lookups.** The request path already awaits
  where it resolves names: routing to a controller, deserializing a job. An
  async `autoloadGet(cref)` exists (`packages/zeitwerk/lib/core-ext/kernel.ts:85`).
  Static imports then bring in what a file names by identifier.
- **Option (c): record string-named edges.** `hasMany("comments")` names
  `Comment` by string. The virtualizer already reads those statically
  (`resolveAssociationTarget`). A build or plugin step could record them, so
  loading `Post` also loads `Comment`. A name built at run time (a
  polymorphic type column) would still miss.

#### Measured cost (`boot-eager-load-cost-measured`, 2026-12-09)

Wall time of `Loader#eagerLoad` (the once loader's, ~0.2 ms, plus the main
loader's) against the whole boot, `await import("config/environment.ts")`,
with `TRAILS_ENV=test`. trails at `2553bb7e58` (built `dist`), Node 26.13;
trailmap at `e09d1c0` on its pinned `@blazetrails/*` 0.1.0-alpha0.4.

| App                      | Host                  | Boot                     | Eager load                       | Share |
| ------------------------ | --------------------- | ------------------------ | -------------------------------- | ----- |
| twitter-clone (11 files) | plain Node, 5 runs    | 2.1–2.8s                 | 52–78 ms                         | ~2.5% |
| twitter-clone            | vitest, per test file | setup+collect ≈ 2.7–2.9s | 49–51 ms (global setup 89–96 ms) | ~2%   |
| trailmap (138 files)     | plain Node, 5 runs    | 3.5–4.9s                 | 281–401 ms                       | ~8%   |
| trailmap                 | vitest, per test file | setup 4.3–4.5s           | 394–476 ms                       | ~10%  |

With the eager load skipped (`Loader#eagerLoad` patched to return; it is
what `config.deferBootEagerLoad`, `finisher.ts:121`, does for the main
loader), twitter-clone boots in the same 2.1–2.6s, inside the noise, and both
of its test files fail: they read models the eager load put on `TopLevel`.
trailmap does not boot at all: `config/environment.ts`'s
`loadModelSchemas` raises `NameError: uninitialized constant StatsSync`, and
every test file fails in setup. So the bound on what a non-eager boot saves is
the eager-load column, about 50 ms per test file for a small app and about
0.4 s for trailmap, and getting it needs the application's own boot code to
stop assuming every constant is loaded.

Commands (scratch scripts, not committed). Plain Node, a preload that wraps
`Loader.prototype.eagerLoad` from the app's resolved `@blazetrails/zeitwerk`
`dist/loader.js` and returns early when `SKIP_EAGER` is set:

```sh
node --import ./measure-preload.mjs ./measure-boot.mjs <app-dir>
SKIP_EAGER=1 node --import ./measure-preload.mjs ./measure-boot.mjs <app-dir>
```

Vitest: twitter-clone externalizes `packages/`, so the same preload runs in
each worker (`NODE_OPTIONS="--import ./measure-preload.mjs" npx vitest run
test/models/smoke.test.ts`, and `test/integration/api.test.ts`). trailmap's
vitest transforms the framework, so the wrapper is a setup file placed before
`test/test-helper.ts` in a copy of its `vitest.config.ts`
(`npx vitest run --config <copy> test/routes.test.ts`, and
`test/models/backlog.test.ts`). The eager-load figure is `performance.now()`
around the call, outside vitest's transform; Boot and setup are vitest's own
`Duration` breakdown.

Reading against open question 2's recommendation: the cost is a few percent
of a boot for a small app and about a tenth for trailmap, and the rest of the
per-file boot (framework import, initializers, schema) dominates either way.

### Rails-facing API

Unchanged, and held by a test rather than by intention: trailties'
`zeitwerk-integration` suite
(`vendor/rails/v8.0.5.2/railties/test/application/zeitwerk_integration_test.rb`)
runs once more with the application loaded through the plugin, so `collapse`,
`ignore`, `autoload_lib`, inflections, a custom `push_dir` namespace,
`autoload_once_paths` and `do_not_eager_load` are each seen to configure the
glob and the walk alike.

## Non-goals

- **Changing the ported Zeitwerk API, its tests or its parity marks.** See
  open question 6.
- **Bare-name references in app code.** A file still imports what it names
  (RFC 0213 non-goal).
- **Client-side framework HMR.** React or Svelte fast refresh is whatever the
  app's client plugins provide.
- **Removing `DevServerProxy` or the vite_rails install path.** They stay
  ported and selectable.
- **Running `trails console`, `runner` or rake tasks inside Vite.** They have
  one module graph already.
- **A reload test inside vitest's own runner.** Reload tests start a Vite
  server from a test, as `packages/trailties/test/server/dev-server-config-x.trails.test.ts`
  does.
- **Changing `@blazetrails/browser-runtime`.** It has its own virtual file
  system and loader hook.

## Alternatives considered

- **A general Rack plugin** (`@blazetrails/vite-plugin-rack`) instead of a
  trails one. Only the `configureServer` bridge is generic: mounting a Rack
  app and forwarding upgrades. The autoload import graph, the `Trails`
  identity check, the reload and most of the `node` build are specific to
  trails, and the import graph is the part every application gets. A Rack
  plugin would not remove the boilerplate, and no consumer without trails is
  known. `vite-server-trails-is-renamed-vite-plugin-trails` puts the bridge
  in its own unexported module with no trailties import, so it can be
  extracted if one appears.
- **Keep the two-process model and generate `imports.generated.js` in
  development.** The first draft of this RFC. It needs the application booted
  once to learn its configuration and again to run, a writer that races
  `build --watch`, and still leaves reload on the resolve hook.
- **A plugin that only injects the importer.** A virtual module whose body is
  the two lambdas removes the boilerplate under vitest in about forty lines.
  It was the fallback in an earlier draft. `import-meta-glob-…` now stands
  without server mode and does the same job with the table, so this is not
  needed under any ruling.
- **Inline `@blazetrails/zeitwerk` and ruby-compat under vitest**
  (`server.deps.inline`), so their `import()` goes through Vite. Unverified;
  trailties imports zeitwerk externally, so two zeitwerk instances are likely.
- **A glob with fixed patterns** (`/app/**`), needing no configuration. It
  misses a custom autoload path and silently reintroduces the second
  instance for it.
- **A manifest in development.** See § "The import graph".
- **The rackup Node handler owns HTTP and Vite runs in middleware mode.** The
  reverse embedding. It keeps `-p` and `-b` with rackup, and may be what
  `dev-server-embedded-vite-is-taken-over-by-vite-plugin-ruby` needs. The
  spike served Rack requests this way and did not serve a client asset or
  open the HMR socket, so it does not choose between the two.
  `plugin-serves-client-assets-from-the-trails-server` makes the choice,
  where the socket is in play.
- **Compile `.tse` in a Vite `transform`.** Views would become modules in
  Vite's graph and hot update like any other. It needs a second compile
  path beside `buildViews`, whose `tsc` emit and chained source map the
  precompile ruling relies on, and a build would still write
  `.trails/views/`. Not taken here; § "trails-tsc" reuses `watchViews`.

## Risks

- **Coupling to Vite's Environment API.** It arrived in Vite 6 and still
  changes between majors; the repo is on Vite 7.3. Every use sits in one
  package, behind the spike's findings, and a Vite major is taken as a
  deliberate bump with the integration tests as its gate.
- **A move away from Rails' model.** Rails runs a server and, separately, an
  asset process. Server mode puts both in one process. Under the amended
  ruling on open question 1 it is opt-in, and the default stays the
  two-process port RFC 0235 ratified; the cost is two topologies to keep
  tested.
- **Development and production load differently.** Development evaluates
  through Vite's transform; production runs a bundle or a compiled tree. An
  order-dependent bug can appear in one only. The plain-node entry check
  (root `CLAUDE.md` § "Call-time constant resolution") and the nightly SSR
  bundle check (story `vite-ssr-bundle-check-in-ci`, trails#10363) cover the
  framework; an app has `trails server -e production` over its build. Open
  question 7, answered (c), confines this to the bundled targets.
- **Rollup and cycles.** A Rollup SSR bundle already threw TDZ on a
  framework cycle once (story `rollup-ssr-bundle-tdz-in-connection-adapters-cycles`,
  trails#10324). Bundling the app by default makes that class of bug an
  everyday one.
- **Boot cost.** Vite transforms each application file on first import. An
  11-file application boots about 0.3 s slower (§ "Phase 0 findings", point
  7); how that grows with size is unmeasured.
- **Two instances by another route.** A framework package the runner fails
  to externalize is evaluated twice, and so is application code the loader
  imports outside the runner. Both happened in the spike, and the second
  still answered 200. The plugin's boot-time identity check is the guard.
- **No type check runs in server mode.** The default app keeps its `types:`
  process in `Procfile.dev`; a server-mode app has none, and runs
  `bin/trails build --watch` by hand or relies on the editor. See open
  question 8.
- **Reversal churn.** `procfile-dev-written-by-an-install-step-not-app-generator-bin`
  and `chatter-example-typechecks-clean` (RFC 0357, draft) edit files this
  RFC deletes. A ruling on open question 1 should settle them first.

## Rollout

The plugin has two parts, and the order follows from that. The **import
graph** (the virtual module and the injected import) needs no dev server and
no ruling on open question 1: it is what removes the boilerplate, under
vitest. **Server mode** (the application loaded through the module runner by
`trails server`) is what open question 1 asks about. Under its amended
ruling (2026-12-11) server mode stays opt-in: the generated default remains
the vite_rails two-process topology, and Phase 3 adds a `trails new` flag
that selects server mode once reload and client assets both work under it.

Stories are hand-written under `stories/` because `tasks new` refuses an
un-ingested RFC. Every story is under the 700 ceiling. No story is promoted
before the rulings its phase names. `vite-ssr-runner-spike` was run ahead of
that, at the operator's request; its findings are above and its test is
unmerged.

**Phase 0, evidence.**

| Story                           | Cluster    | est-loc | Deps |
| ------------------------------- | ---------- | ------- | ---- |
| `vite-ssr-runner-spike`         | plugin     | 150     |      |
| `boot-eager-load-cost-measured` | eager-load | 100     |      |

**Phase 1, the import graph.** After open question 4. Does not wait for open
question 1. The first user-visible result: the boilerplate goes.

| Story                                                      | Cluster | est-loc | Deps                                                                   |
| ---------------------------------------------------------- | ------- | ------- | ---------------------------------------------------------------------- |
| `vite-plugin-trails-package-promotes-trails-plugin`        | plugin  | 300     | `vite-ssr-runner-spike`                                                |
| `import-meta-glob-supplies-the-autoload-imports`           | graph   | 400     | `vite-plugin-trails-package-promotes-trails-plugin`                    |
| `environment-template-drops-the-importer-boilerplate`      | graph   | 200     | `import-meta-glob-supplies-the-autoload-imports`                       |
| `importer-seams-are-deleted-once-trailmap-uses-the-plugin` | graph   | 150     | `environment-template-drops-the-importer-boilerplate`; open question 5 |

**Phase 2, server mode, opt-in.** After open question 1. No template turns it
on. Until `vite-hot-update-drives-the-reloader` lands, server mode runs with
reloading off and says so.

| Story                                                | Cluster | est-loc | Deps                                                   |
| ---------------------------------------------------- | ------- | ------- | ------------------------------------------------------ |
| `plugin-loads-app-code-through-the-module-runner`    | plugin  | 600     | `import-meta-glob-supplies-the-autoload-imports`       |
| `vite-hot-update-drives-the-reloader`                | reload  | 450     | `plugin-loads-app-code-through-the-module-runner`      |
| `plugin-serves-client-assets-from-the-trails-server` | plugin  | 400     | `plugin-loads-app-code-through-the-module-runner`      |
| `hot-update-reloads-only-the-invalidated-constants`  | reload  | 500     | `vite-hot-update-drives-the-reloader`; open question 3 |

**Phase 3, server mode as a generator option.** `trails-new-app-…` adds the
`trails new` flag that turns server mode on; the default template is
unchanged. The root `CLAUDE.md` bullets are rewritten after it, when they are
true. The package rename can land any time after Phase 1.

| Story                                              | Cluster   | est-loc | Deps                                                                                             |
| -------------------------------------------------- | --------- | ------- | ------------------------------------------------------------------------------------------------ |
| `trails-new-app-runs-on-trails-server-alone`       | plugin    | 400     | `vite-hot-update-drives-the-reloader`, `plugin-serves-client-assets-from-the-trails-server`      |
| `claude-md-records-trails-as-a-vite-plugin`        | rails-api | 80      | `trails-new-app-runs-on-trails-server-alone`, `vite-server-trails-is-renamed-vite-plugin-trails` |
| `vite-server-trails-is-renamed-vite-plugin-trails` | plugin    | 250     | `vite-plugin-trails-package-promotes-trails-plugin`                                              |

**Phase 4, build.** Depends on the import graph, not on server mode. Open
question 7 decides whether the `node` target reaches the generated
`Dockerfile`.

| Story                                  | Cluster | est-loc | Deps                                             |
| -------------------------------------- | ------- | ------- | ------------------------------------------------ |
| `vite-build-emits-a-node-server-entry` | build   | 450     | `import-meta-glob-supplies-the-autoload-imports` |
| `vite-build-worker-and-lambda-targets` | build   | 400     | `vite-build-emits-a-node-server-entry`           |
| `vite-build-electron-target`           | build   | 250     | `vite-build-emits-a-node-server-entry`           |

**Phase 5, the typed index.** No story here depends on the plugin.

| Story                                                    | Cluster     | est-loc | Deps                                       |
| -------------------------------------------------------- | ----------- | ------- | ------------------------------------------ |
| `const-get-on-top-level-is-typed-by-the-constant-table`  | typed-index | 120     |                                            |
| `generated-app-sees-a-live-constant-table`               | typed-index | 200     |                                            |
| `association-targets-resolve-through-the-constant-table` | typed-index | 400     | `generated-app-sees-a-live-constant-table` |

**Phase 6, held by rulings.**

| Story                                               | Cluster    | est-loc | Deps                                             |
| --------------------------------------------------- | ---------- | ------- | ------------------------------------------------ |
| `zeitwerk-integration-suite-runs-under-the-plugin`  | rails-api  | 300     | `vite-hot-update-drives-the-reloader`            |
| `non-eager-boot-loads-on-demand-through-the-runner` | eager-load | 600     | `boot-eager-load-cost-measured`; open question 2 |

Total: about 6,400 lines over 20 stories.

### What each ruling changes

Open question 1 has three answers, and the story graph was written for (a);
it is now ruled (a) as amended on 2026-12-11 (server mode opt-in, not the
default), which keeps every (a) story and changes only what
`trails-new-app-…` and `claude-md-records-…` deliver.
Under the others:

| Story                                                                                                                   | (a) yes                 | (b) build only                                                                                 | (c) no                                            |
| ----------------------------------------------------------------------------------------------------------------------- | ----------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| `vite-plugin-trails-package-promotes-trails-plugin`                                                                     | as written              | as written                                                                                     | narrowed to creating the package, about 100 lines |
| `import-meta-glob-…`, `environment-template-…`, `importer-seams-…`                                                      | as written              | as written                                                                                     | as written                                        |
| `plugin-loads-…`, `vite-hot-update-…`, `plugin-serves-client-assets-…`, `trails-new-app-…`, `hot-update-reloads-only-…` | as written              | closed `FALSIFIED:`                                                                            | closed `FALSIFIED:`                               |
| `claude-md-records-…`                                                                                                   | as written              | narrowed to the boundary bullet; its dependency becomes `vite-build-emits-a-node-server-entry` | closed `FALSIFIED:`                               |
| `vite-build-…` (three stories)                                                                                          | as written              | as written                                                                                     | closed `FALSIFIED:`                               |
| `zeitwerk-integration-suite-…`                                                                                          | as written              | runs under vitest's graph; its dependency becomes `import-meta-glob-…`                         | the same as (b)                                   |
| typed index (three stories), `boot-eager-load-cost-measured`                                                            | as written              | as written                                                                                     | as written                                        |
| `non-eager-boot-loads-on-demand-…`                                                                                      | follows open question 2 | follows open question 2                                                                        | follows open question 2                           |

So "no" leaves about 2,000 lines: the narrowed package, the import graph
under vitest, the seam deletion, the typed index, the integration suite and
the measurement.

### Existing stories this RFC touches

None is moved or edited by this PR. Where a row says a story is superseded,
narrowed or absorbed, that is reported to the operator; no story here changes
another story's status.

| Story (RFC)                                                                                                                   | Status | Relation                                                                                                                     |
| ----------------------------------------------------------------------------------------------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------- |
| `dev-server-embedded-vite-is-taken-over-by-vite-plugin-ruby` (0142)                                                           | draft  | Its server-mode case is absorbed by `plugin-serves-client-assets-…`; not a dependency                                        |
| `non-eager-boot-defers-autoload-to-first-reference` (0142)                                                                    | draft  | Holds open question 2 and the parked tests; superseded by `non-eager-boot-loads-on-demand-…` under (b)/(c); not a dependency |
| `trailmap-boots-in-process-under-vitest` (0136)                                                                               | draft  | Its `setLoadImporter` criterion is replaced by `importer-seams-are-deleted-…`                                                |
| `package-engine-models-reload` (0357)                                                                                         | draft  | Unchanged; external files are outside the runner                                                                             |
| `procfile-dev-written-by-an-install-step-not-app-generator-bin` (0357)                                                        | draft  | Not moot under the amended ruling: the default app keeps `Procfile.dev`                                                      |
| `chatter-example-typechecks-clean` (0357)                                                                                     | draft  | Edits a `Procfile` this RFC removes                                                                                          |
| `zeitwerk-push-dir-inside-configure-block` (0248)                                                                             | ready  | Unrelated mechanism; same test file as the integration-suite story                                                           |
| `vite-trails-dev-server-topology` (0235), `vite-dev-server-is-a-rackup-handler` (0217)                                        | done   | The topology this reverses, and the handler it reuses                                                                        |
| `zeitwerk-seats-a-second-module-instance-under-vitest` (0142), `rfc-0213-records-loader-importer` (0213)                      | done   | Introduced `Loader#importer`; this retires its use                                                                           |
| `trails-build-writes-an-entry-that-installs-the-autoload-imports`, `trails-build-installs-config-file-imports-for-aot` (0142) | done   | The build artifacts the server build embeds                                                                                  |

## Verification

- `config/environment.ts.tt` is three statements: the `Trails` import, the
  `application` import, and `export default await Trails.initialize()`. No
  file under `examples/*/config/environment.ts` names `importer` or
  `setLoadImporter`.
- In a generated app's vitest suite,
  `TopLevel.Post === (await import("../app/models/post.ts")).Post`.
- A test starts `trails server` in development, edits a model, and the next
  request sees the change, with one generation of each class alive and no
  `zeitwerk=` in any module URL.
- `rm -rf node_modules/vite` in a built `node`-target app, then
  `trails server -e production` serves a request.
  `production-boot.trails.test.ts` stays green.
- A test edits a `.tse` view under a running development server with no
  `bin/trails build --watch` process, and the next request renders the edit.
- `examples/cloudflare-worker` and `examples/serverless-lambda` have no
  `bundle.mjs`.
- In a generated app with no edits, `constGet(TopLevel, "Post")` type-checks
  as `typeof Post`.
- `pnpm parity:api` and `pnpm parity:test` deltas for `zeitwerk` are zero.

## Changelog

- 2026-12-08: initial RFC. Restructured before filing, on operator direction,
  from "generate the manifest in every environment" to "trails as a Vite SSR
  plugin"; the first shape is under § "Alternatives considered".
- 2026-12-08: added § "Recommendation: decide after Phase 0", with the case
  for staying on the current topology.
- 2026-12-08: ran `vite-ssr-runner-spike`; added § "Phase 0 findings". No
  gating point failed.
- 2026-12-08: reran the spike against the published alpha packages; Vite's
  default externalizes an installed framework.
- 2026-12-08: self-review pass. Added § "trails-tsc" and open questions 7
  (default deploy) and 8 (type check in development); folded the spike's
  findings into § "Design", § "Risks" and six stories; explained the second
  reload the spike observed.
- 2026-12-08: review of a4d303b56. The import graph now lands before server
  mode, which is opt-in until `trails-new-app-…`; the CLAUDE.md story follows
  that one; the two RFC 0142 dependencies are dropped and their cases
  absorbed; § "What each ruling changes" added; the spike story's criteria
  match what was run; `importer-seams-are-deleted-once-trailmap-uses-the-plugin`
  added for open question 5.
