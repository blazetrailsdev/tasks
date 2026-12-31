---
rfc: "0407-flipper-gem-port"
title: "@blazetrails/flipper: port flipper 1.5.1 (feature flags, storage adapters, UI, API and Cloud client)"
status: active
created: 2026-12-22
updated: 2026-12-30
owner: "@deanmarano"
packages:
  - flipper
  - sanitize
  - html-sanitizer
  - ruby-compat
clusters:
  - flipper-setup
  - flipper-sanitize
  - flipper-core
  - flipper-adapters
  - flipper-app
  - flipper-api
  - flipper-ui
  - flipper-cloud
  - flipper-close
related-rfcs:
  - "0199-nokogiri-html-sanitizer-parity"
  - "0315-html-sanitizer"
  - "0348-ruby-compat"
priority: 9
---

# RFC 0407 — `@blazetrails/flipper`: port the flipper gem

## Summary

Port [flipper](https://github.com/flippercloud/flipper) 1.5.1 (tag `v1.5.1`, SHA
`a744e49a889f569baf8245b33712f308ad623225`, the latest release on 2026-12-22,
MIT) to a new published package, `@blazetrails/flipper`. Flipper is the usual
feature-flag library for Rails. A flag can be on for everyone, for named actors,
for groups, for a percentage of actors or of time, or by a rule over an actor's
properties. The port covers the core, the storage adapters whose client
libraries trails already has, the Rails engine and generators, the command line,
the web UI, the JSON API and the Flipper Cloud client.

The UI needs the `sanitize` gem, which trails does not have, so this RFC also
ports sanitize 7.0.4 to `@blazetrails/sanitize`.

It is a large port: 82 stories, about 37,000 estimated lines. A usable product
comes much sooner: an app that stores its flags in its database and checks them
takes 26 of those stories, about 11,600 lines. That is
`flipper-setup-generator`, `flipper-active-record-adapter-specs` (the database
adapter's own suite, on all three databases) and everything they depend on.
Another 12 specs-only stories, about 5,100 lines, port the rest of upstream's
specs for that code (features, gates, expressions, the engine). With those it is
38 stories and about 16,700 lines.

## Motivation

A trails app has no way to ship code behind a flag, and a Rails app that uses
flipper cannot move to trails without replacing it.

**No prior art.** `grep -rli flipper rfcs/` finds nothing, and trails has no
`packages/flipper` or `vendor/flipper` (checked at `70fad88c0e`).

**Size.** Line counts are `wc -l` at the tag. Example counts come from
`rspec --dry-run` on ruby 3.3.11, so shared examples count once for each adapter
that runs them.

| Part                      | Ruby files |      Lines |  Examples |
| ------------------------- | ---------: | ---------: | --------: |
| `lib/**/*.rb`, whole repo |        191 |     14,428 |     3,837 |
| Out of scope (Non-goals)  |          8 |        778 |       172 |
| **In scope**              |    **183** | **13,650** | **3,665** |

There are also 11 UI views (646 lines), three migration templates, and the
Minitest suites under `test/` and `test_rails/`.

**The pin is healthy.** 3,052 of the 3,837 examples were run with Rails 8.1.4.1:
all passed. The other 785 were not run, because their spec files need a database
server, or cover an adapter this RFC leaves out.

## Design

### 1. Vendor anchor

`flipper` → `https://github.com/flippercloud/flipper.git`, `ref: "v1.5.1"`,
package `flipper`, `libPath: "lib/flipper"`, `libEntryFile: "lib/flipper.rb"`,
`extraLibPaths: ["lib/./generators"]`, `testPath: "spec"`,
`extraTestPaths: ["test", "test_rails"]`. Flipper is not in Rails'
`Gemfile.lock`, so this RFC is the pin's authority.

### 2. One package, with an import path for each part

Upstream is one repository that publishes 12 gems. They share `lib/flipper/`,
and the split exists so that an app installs only the client libraries it needs.
A plugin gem's own entry file is one `require` line. In npm, optional peer
dependencies and subpath exports do that job, as `@blazetrails/pagy` already
does:

| Ruby                                    | trails                                        |
| --------------------------------------- | --------------------------------------------- |
| `gem "flipper"`                         | `@blazetrails/flipper`                        |
| `gem "flipper-active_record"`           | `@blazetrails/flipper/adapters/active-record` |
| `gem "flipper-redis"`, `flipper-dalli`  | `…/adapters/redis`, `…/adapters/dalli`        |
| `gem "flipper-ui"`, `gem "flipper-api"` | `…/ui`, `…/api`                               |

- The package requires `@blazetrails/ruby-compat`, `date` and `rack`. Everything
  else is an optional peer, and the root entry imports none of them.
- Importing the ActiveRecord, Redis or PStore adapter makes it the default
  store, as requiring the file does in Ruby. In Rails, Bundler does that
  `require`. In trails, the initializer that `flipper:setup` writes contains the
  import.

### 3. Checking a flag is async

ActiveRecord, Redis, the cache stores and `Net::HTTP` are all async in trails,
so every method that reads or writes an adapter returns a promise:

```ts
if (await Flipper.isEnabled("search", currentUser)) { … }
await Flipper.enableActor("search", currentUser);
```

- **Every adapter is async, Memory included.** Otherwise code written against
  Memory in tests would break on ActiveRecord.
- **A forgotten `await` would turn a flag on**, because a promise is truthy.
  TypeScript rejects `if (Flipper.isEnabled("x"))` (TS2801), and a type test
  pins that. It accepts `if (!Flipper.isEnabled("x"))`, which would then never
  run, so apps need the `no-misused-promises` lint rule as well. The package
  README opens with this.
- **Expressions and groups are async too.** `FeatureEnabled` reads another flag
  in the middle of an expression, and a group's block may query the database.
  Actors and gates are awaited in order and stop at the first match, never with
  `Promise.all`.
- **`rescue` must wrap an awaited call.** `Failsafe` and `Failover` exist to
  catch storage errors, and an unawaited rejection would get past them.
- **These stay synchronous:** `Flipper.instance`, `Flipper.feature(name)`,
  `Flipper.register`, `Flipper.group`, `configure`, and building an expression.
- **`Feature#inspect` cannot await**, so it leaves out the state and the enabled
  gates.

### 4. Thread-local state

Flipper keeps its DSL, and so its memoized values, on `Thread.current`.
trails has the same boundary: rackup's Node handler runs each request on a pool
`Thread` and clears that thread's locals afterwards
(`packages/rackup/lib/handler/node.ts`). So `Flipper.instance` and the
`Memoizer` middleware port directly, and two requests do not share memoized
values.

One trails `Thread` can have several checks in flight at once, though, which a
Ruby thread cannot. State that is set and restored around a block must
follow the async call chain and not the Thread. This is the rule in trails'
`docs/porting/promises.md`, "A thread-local block stack forks per async block".
Three places need it:

- `FeatureEnabled`'s set of features being evaluated, which guards against
  cycles. On the Thread, two concurrent checks would see each other's entries,
  and one would wrongly answer `false`.
- `Strict.adding`, the one feature allowed to be created.
- `Strict.sync_mode`, which turns strict checks off. Leaking it would skip them
  for a sibling check.

`Memoizable` has a related race: a read that is in flight while the flag is
changed must not put the old value back in the cache.

### 5. Names

- Methods follow the usual rules: `enabled?` is `isEnabled`, `exist?` is
  `isExist`, `Flipper[:x]` is `Flipper.get("x")`. `sync_version=` writes to
  storage, so it is `setSyncVersion`.
- An actor is any object that answers `flipperId`, and `flipperProperties` if it
  has any.
- **Three classes define `method_missing`**, and each gets a row in
  `docs/method-missing-definers.md`: the `Flipper` module (`Flipper.<name>` for
  a named instance), `NamedProxy`, and `Types::Actor`, which forwards to the
  wrapped object. None may answer `then`, or awaiting one would call it.
- A named instance is reached by its camelCase name: `config.named("cross_app")`
  is `Flipper.crossApp`. The stored name stays `cross_app`, because it is part
  of environment variables, Rack keys and credentials.

### 6. Comparisons follow Ruby

`Flipper.property("plan_level").gt(5)` must not turn a string into a number, as
JS would. In Ruby, comparing a String with an Integer raises, and flipper turns
that into `false`. The comparison functions go through ruby-compat, and
`Expression.build` looks names up only in the `Expressions` namespace, because
the names come from stored JSON.

### 7. Stored data matches the Ruby gem

A Rails app that moves to trails keeps its `flipper_features` and
`flipper_gates` tables, and may run both apps on them for a while. So:

- Gate keys and JSON keys keep Ruby's spelling (`percentage_of_actors`,
  `flipper_id`) in every adapter, export, API body and UI form.
- **Percentage buckets are identical.** The gate hashes the feature name and the
  actor's id with CRC-32 over UTF-8 bytes. Several actors are first sorted by
  bytes, where JS sorts by UTF-16 units. A fixture generated by the Ruby gem
  pins at least 1,000 rows.
- An Active Record id is `"User;1"`: the Ruby class name, then the id. A
  namespaced model keeps `Admin::User`.
- `RedisCache` stores Marshal data, which Ruby and trails cannot share
  (`docs/porting/runtime-facts.md`). The two apps need different cache prefixes.

### 8. Engine, generators and command line

The engine follows `packages/devise/lib/trails.ts`. It keeps the Ruby
environment variables (`FLIPPER_MEMOIZE`, `FLIPPER_STRICT` and the rest) and the
`config.flipper` options. `TestHelp` hooks `ActiveSupport::TestCase`; its RSpec
branch has nothing to hook in trails. The generators are `flipper:setup`,
`flipper:active_record` and `flipper:update`. The `flipper` command builds on
ruby-compat's `OptionParser` and `@blazetrails/thor`.

### 9. UI and API

Both are Rack apps with an ordered list of action classes matched by regex, on
the ported rack, rack-protection and rack-session. The 11 ERB views become
`.tse`. Bootstrap, Popper and Flipper's own CSS and JS ship byte for byte,
because the layout carries `integrity` hashes for Bootstrap and Popper.

The UI runs the banner and feature descriptions through `Sanitize.fragment`.
That is the only use of sanitize, but it is the UI's defence against injected
HTML, so sanitize is ported and not approximated. Version 7.0.4 requires
`crass ~> 1.0.9`. trails' crass port is at 1.0.6, so
`crass-security-bump` moves it to 1.0.10 (Open question 6).

### 10. Gaps found in ruby-compat

`PStore`, `Concurrent::Map#put_if_absent`, a writable
`TimerTask#execution_interval`, `RUBY_PATCHLEVEL` and `RUBY_RELEASE_DATE`.
`ruby-compat-pstore` and `ruby-compat-gaps-for-flipper` cover them.
`OptionParser` also lacks `order` and `permute`, which the command line is built
on: `ruby-compat-option-parser-order-and-permute`.

## Non-goals

- **The Mongo, Moneta, Sequel and Rollout adapters:** trails has no port of
  their client libraries. They are 8 files (778 lines) and 145 examples, and
  become permanent rows. An app can still write its own adapter with the shared
  adapter tests.
- **Gemspec and README specs:** 27 examples about Ruby packaging.
- **Rack 2:** trails ships rack 3.2.8, so the Rack 2 compatibility tests are
  permanent rows.
- **State after `fork`:** trails already rules those tests unportable
  (`docs/porting/runtime-facts.md`).
- **`statsd-ruby`:** the subscriber is ported and takes any client. The gem is
  used only in its spec.
- **`examples/`, `benchmark/`, `docs/`:** not part of the gem.

## Alternatives considered

- **Use an existing JS flag library.** Rejected: a Rails app could not keep its
  flipper tables and percentage buckets, so it could not move over in place.
- **Port only the core and ActiveRecord.** Much smaller, and phase 3 is that
  cut. Not chosen as the whole scope because the UI is a main reason to pick
  flipper. The later phases can be dropped or postponed without rework.
- **Make reads synchronous after a preload.** `Memoizer` loads every flag at the
  start of a request, so a synchronous `isEnabled` could answer from memory.
  Rejected: jobs, consoles and scripts have no preload, so the same call would
  work in one place and fail in another.

## Rollout

1. **Setup** — `vendor-flipper-source`, `flipper-package-setup` and
   `ruby-compat-gaps-for-flipper`. `ruby-compat-pstore` and
   `ruby-compat-option-parser-order-and-permute` can wait for phase 4 and the
   command line.
2. **Core** — the `flipper-core` cluster: values and expressions, gates, the
   Memory adapter, `Feature`, the entry module, the shared adapter tests, then
   the wrapping, guard and sync adapters and named instances. Most of its spec
   stories can run in parallel once `flipper-dsl-and-entry` lands.
3. **Usable in an app** — `flipper-active-record-adapter`,
   `flipper-cache-adapters` (the `Memoizer` specs use it), `flipper-middleware`,
   `flipper-instrumentation`, `flipper-engine`,
   `flipper-active-record-generator`, `flipper-setup-generator`, `flipper-cli`,
   and their specs. The database adapter counts as usable only once
   `flipper-active-record-adapter-specs` passes.
4. **Other adapters** — `flipper-dalli-adapter`, `flipper-redis-adapters`,
   `flipper-pstore-adapter`, `flipper-http-adapter`,
   `flipper-poller-and-poll-adapter`
5. **API** — the `flipper-api` cluster, then `flipper-http-adapter-specs`,
   which run the adapter against it
6. **sanitize, then UI** — the `flipper-sanitize` and `flipper-ui` clusters
7. **Cloud** — the `flipper-cloud` cluster, after phase 4's HTTP and polling
   adapters. `flipper-cloud-migrate` also needs the UI and the command line.
8. **Close** — `flipper-parity-closeout`

Phases 4, 5 and 6 can run side by side after phase 2 and `flipper-middleware`.

Upstream's files `require` each other in circles, so some stories leave a branch
for a later one, mostly the Cloud branches. Each says which story completes it.

## Verification

- `pnpm parity:api --package flipper` and `parity:test` at 100%, less the
  permanent rows named above; the same for `sanitize`.
- The ActiveRecord specs pass on SQLite, PostgreSQL and MySQL.
- The percentage fixture matches the Ruby gem on every row.
- A database written by the Ruby gem reads the same from trails for every gate.
- The UI has been used in a browser on a real trails app.

Most story sizes are the upstream files' non-blank, non-comment lines, taken as
one line of TypeScript for one of Ruby. No trial port backs them.

## Open questions

These are for the operator, and must be answered before the RFC goes `active`.

1. **One package or several?** Design § 2 proposes one. The alternative is a
   package for each upstream gem, which matches upstream's install lines but
   adds six more packages, several of them only one to three files.
   Recommendation: one.
2. **Is the Cloud client in scope?** It is 1,476 lines and 253 examples in the
   main gem, and it talks to a paid third-party service. Its specs stub the
   network, so nothing here would test it against the real service without an
   account. Recommendation: keep it, last; dropping it means closing the
   `flipper-cloud` cluster and leaving out one UI action and one CLI command.
3. **How does the `Poll` adapter start?** Its `initialize` may do a first sync
   over HTTP, and Cloud fills its memory the same way. trails' rule for async
   `initialize` is an awaited `static new`, but that would make
   `Flipper.instance` async for Cloud users only. Recommendation: the
   constructor starts the work on a `Thread` and every read joins that Thread
   first. The rule allows a constructor to create a `Thread`.
4. **Should the UI contact flippercloud.io by default?** Upstream does, at most
   once a day, to show a "new version" badge, and it shows a Flipper Cloud
   advertisement. In trails the badge would advertise Ruby gem releases.
   Recommendation: keep both options, but default `version_check_enabled` to
   `false`, recorded as a deliberate difference. `flipper-ui-core` and
   `flipper-ui-core-specs` carry this.
5. **What does the HTTP adapter call itself?** Upstream sends
   `client-language: ruby` and the Ruby version to the server, Flipper Cloud
   included. Recommendation: send `typescript` and the Node version, so the
   service is not misled.
   **Ruled by the operator, 2026-12-30:** send `client-language: typescript`,
   `client-language-version` as the runtime's version (Node's, or Bun's under
   Bun), `client-engine` as `node` or `bun`, and `trails=<version>` in place of
   `rails=<version>` in `client-framework`. This holds for every Flipper
   server, Flipper Cloud included.
6. **May crass move ahead of Rails' lockfile?** trails pins crass at 1.0.6
   because Rails 8.1.4.1's lockfile does. Releases since then fix ways to
   smuggle CSS past sanitizers built on it. Recommendation: yes, and consider
   doing it before this RFC, because loofah uses the same crass port. The
   alternative is sanitize 7.0.0, which accepts crass 1.0.6 but lacks four
   releases of security fixes.

## Changelog

- 2026-12-22: initial RFC
- 2026-12-30: Open question 5 ruled on (the HTTP adapter's `client-*` headers)
