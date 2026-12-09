---
rfc: "0000-solid-errors-gem-port"
title: "@blazetrails/solid-errors: port the solid_errors database-backed error tracker"
status: draft
created: 2026-12-09
updated: 2026-12-09
owner: "@deanmarano"
packages:
  - solid-errors
  - activesupport
  - activerecord
  - actionpack
  - solid-queue
  - trailties
  - ruby-compat
max-est-loc: 1600 # one story copies the gem's 1,378-line generated stylesheet partial verbatim (Design §8)
clusters:
  - solid-errors-foundation
  - solid-errors-reporter
  - solid-errors-core
  - solid-errors-dashboard
  - solid-errors-mailer
  - solid-errors-install
---

<!-- Unnumbered until merge: `scripts/finalize-rfc.mjs` swaps 0000 for the
     assigned number at merge. -->

# RFC — @blazetrails/solid-errors: port the solid_errors database-backed error tracker

## Summary

`solid_errors` (`https://github.com/fractaledmind/solid_errors`) is a Rails
engine that records every error reported through `Rails.error` into two
database tables, groups repeats by a fingerprint, and serves a dashboard to
browse, resolve and delete them, with optional email notification. This RFC
ports its latest release, v0.9.1, as `@blazetrails/solid-errors`: the
subscriber, the two models, the dashboard controllers and views, the mailer,
and the `solid_errors:install` generator, with the gem's 58 tests.

It is the fourth Solid gem in trails, after `solid_cache`, `solid_queue` and
`solid_cable` (the closed `solid-stack` RFC), and the first with a user
interface.

## Motivation

Verified on 2026-12-09:

- trails has an error reporter and nothing that stores what it reports.
  `Trails.error` (`packages/trailties/lib/trails.ts:178`) answers
  `ActiveSupport::ErrorReporter`
  (`packages/activesupport/lib/error-reporter.ts`), with `subscribe`,
  `unsubscribe`, `disable`, `handle`, `record`, `report`, `unexpected` and
  `setContext`. The only subscriber in the organisation is trailmap's
  hand-written Sentry initializer (`trailmap-rails-reports-errors-to-bugsink`
  in the `trailmap` RFC).
- There is no prior art to move. `grep -rni 'solid[_-]errors' rfcs` in the
  tasks repo finds nothing, and there is no `packages/solid-errors` or
  `vendor/solid_errors`. The `solid-stack` RFC lists "Mission Control and
  other Solid companion gems" as a non-goal, which is where this gem sat.
- The gem is small. At v0.9.1 (`749c8939f492`): 354 lines of Ruby under
  `lib/` in six files, 477 under `app/` in eight, 2,085 lines of ERB in
  fourteen templates (1,378 of them one generated stylesheet partial), a
  73-line locale file, and 58 tests in 14 files (about 830 lines with the
  dummy app's own code).
- Everything the gem calls in Rails is already ported, with one exception
  (Design §2). Read from `main`:
  `ExecutionContext.setKey("controller", this)`
  (`packages/actionpack/lib/action-controller/metal/instrumentation.ts:56`) and
  `setKey("job", this)` (`packages/activejob/lib/execution.ts:66`), which is
  what the subscriber's context reads; `httpBasicAuthenticateWith`
  (`packages/actionpack/lib/action-controller/metal/http-authentication.ts:35`);
  `where().missing()`
  (`packages/activerecord/lib/relation/query-methods.ts:108`);
  `ActiveSupport::ParameterFilter`
  (`packages/activesupport/lib/parameter-filter.ts`); `toGlobalId`
  (`packages/globalid/lib/identification.ts:4`); `Digest::SHA256.hexdigest`
  (`packages/ruby-compat/lib/digest.ts`); `Exception#backtrace` as
  `excBacktrace` (`packages/ruby-compat/lib/backtrace-location.ts:142`);
  `Gem.path` (`packages/ruby-compat/lib/gem.ts`); ActionMailer's `deliverLater`,
  `Rescuable`, `Preview`, `addDeliveryMethod` and `TestHelper`
  (`packages/actionmailer/lib/test-helper.ts:43-80`); the content security
  policy nonce helpers; and `Engine.isolateNamespace` with `app/` paths and
  `config/locales` (`packages/trailties/lib/engine.ts:238-247`, `:518`).
- The gem is a candidate for the planned `--blaze` community starter pack.
  This RFC does not depend on that work and adds nothing to the app
  generator.

Citations of the form `vendor/solid_errors/v0.9.1/...` in this RFC and its
stories name the path the tree will have once `solid-errors-vendor-gem`
lands; line numbers were read from the `v0.9.1` tag.

## Design

### 1. One package, on the Solid shape

`@blazetrails/solid-errors` follows `packages/solid-cable`: `lib/` holds the
ported files, `lib/engine.ts` extends trailties' `Engine` and calls
`isolateNamespace(SolidErrors)`, `lib/generators/solid-errors/install/` holds
the generator, `parity.config.ts` declares the unit, and the gem is vendored
through `vendor/sources.ts` and compared by `parity:api` / `parity:test`.

Two things are new for a Solid package, both with precedent elsewhere:

- **Views.** Templates live at `packages/solid-errors/app/views/**/*.html.tse`
  and are built into `dist/app/views` by `trails-tsc-views`, as
  `packages/actionmailbox` does (`package.json`, `build:templates`).
- **A dummy app.** The gem's tests boot `test/dummy`. The port keeps one at
  `packages/solid-errors/test/dummy`, as `packages/turbo` and
  `packages/lexxy` do.

Dependencies follow the gemspec (`solid_errors.gemspec:23-29`): actionpack,
actionview, activerecord, activesupport and trailties are regular
dependencies. `@blazetrails/actionmailer` and `@blazetrails/activejob` are
optional peers, because the gem guards every ActionMailer and ActiveJob
reference with `defined?` (`engine.rb:14`, `error_mailer.rb:3-4`,
`subscriber.rb:57`).

### 2. The reporter drops an async subscriber's work

This is the one gap in trails. `SolidErrors::Subscriber#report`
(`subscriber.rb:24-48`) runs `find_by`, `update!` or `create!`, and
`Occurrence.create`, all of which are async in trails. `ErrorReporter#report`
(`packages/activesupport/lib/error-reporter.ts:156-210`) is synchronous: it
calls `subscriber.report(...)` inside a `try`, ignores the return value, and
answers `null`. With a subscriber that answers a promise:

- the promise has no owner, which the "Every promise has an owner" rule in
  trails' `CLAUDE.md` forbids;
- a rejected write is an unhandled rejection instead of reaching the
  `logger.fatal` arm (`error_reporter.rb:230-240`);
- a caller cannot wait for the row. Every test in the gem reads the database
  on the line after `Rails.error.report(error)`.

`error-reporter-report-awaits-an-async-subscriber` fixes it in activesupport:
`report` answers `null` when every subscriber answered synchronously and a
promise of `null` when one answered a promise, the `T | Promise<T>` shape
ratified for `SQLite3::Statement.new`. The rescue covers a rejection, and the
error is marked reported only after the subscribers settle.
`error-reporter-callers-await-report` adds the `await` at the 13 call sites,
all of which sit in async functions already.
`error-reporter-handle-and-record-rescue-an-async-block` makes
`handle` / `record` rescue a rejected block, which they do not today. See open
question 1.

The existing story `bootstrap-initialize-error-reporter` (in the
`trailties-surfaced-deviations` RFC) sets `Trails.error.logger`, without which
a failing subscriber raises into the request it was recording. The engine
story depends on it.

### 3. Configuration

`lib/solid_errors.rb` is a module of `mattr_accessor`s, six of them shadowed
by hand-written readers that fall back to `SOLIDERRORS_*` environment
variables (`solid_errors.rb:32-57`). The options at v0.9.1 are `enabled`,
`connects_to`, `base_controller_class`, `username`, `password`, `send_emails`,
`email_from`, `email_to`, `email_subject_prefix`, `email_every_occurrence`,
`email_subject`, `destroy_after`, `ignored_errors`, `record_params`,
`record_arguments`, `url_helper_name` and `url_options`. The engine copies
`config.solid_errors` onto the module (`engine.rb:9-13`).

In trails the module is a plain object, `SolidErrors`, with `mattrAccessor`
members as `packages/devise/lib/devise.ts:296` declares its own, and option
names camelCased (`config.solidErrors.sendEmails`). The environment variable
names are unchanged. `email_subject` is a lambda taking three keywords and is
a function taking one object, `({ error, occurrence, reason })`.

### 4. Load order

Four of the gem's `app/` files read configuration while their class body is
evaluated: `Record` (`record.rb:7`, `connects_to`), `ApplicationController`
(`application_controller.rb:2`, the superclass is
`SolidErrors.base_controller_class.constantize`, and `:6`, basic auth only
`if SolidErrors.password`), `ErrorMailer` (`error_mailer.rb:3`, the superclass
depends on `defined?(ActionMailer::Base)`) and `BacktraceLine`
(`backtrace_line.rb:12`, `RAILS_ROOT = ::Rails.root`). Rails autoloads `app/`
after the initializers have run, so those reads see the app's settings.

An `extends` clause and a static initializer are module-evaluation reads in
ESM, so none of the four files may be imported from the package entry or from
`engine.ts`. They are loaded by the engine's `app/` autoload paths, after
`solid_errors.config` has run. `Record`'s `connects_to` is the exception: it
is async, so it moves into an engine initializer, as
`packages/solid-cable/lib/engine.ts` does, with the same
`@inventedArm connectsTo — PERMANENT` receipt. See open question 3 for where
the files sit on disk.

### 5. Models and schema

`SolidErrors::Record` is abstract; `Error` (`table_name "solid_errors"`) has
many `Occurrence`s (`solid_errors_occurrences`). The schema is the gem's
`db/errors_schema.rb` template: two tables, a unique index on
`fingerprint`, an index on `resolved_at`, and a foreign key. The gem ships no
migration. The errors database is a separate database the app names in its
database config, as `solid_queue` does, and `connects_to` is optional: with it
unset the tables live in the primary database.

`Occurrence` declares `attribute :context, :json` (`occurrence.rb:6`) so an
adapter that reports the column as text still round-trips a Hash, and three
`after_create_commit` callbacks: send the email, publish
`ActiveSupport::Notifications` events, and prune.

Tests load the gem's schema through a support file,
`test/support/errors-schema.ts`, as `packages/solid-cable/test/support/cable-schema.ts`
does. These are the gem's own tables and models; nothing is added to
ActiveRecord's canonical schema.

### 6. Fingerprint, sanitizer and backtrace

- **Fingerprint.** `Digest::SHA256.hexdigest` of the exception class name,
  sanitized message, severity and source joined with no separator
  (`subscriber.rb:27-33`). The exception class name is `rbModName` of the
  error's constructor, so the `IGNORED_ERRORS` list of Ruby class names
  (`subscriber.rb:3-22`) matches trails' error classes unchanged.
- **Sanitizer.** `SolidErrors::Sanitizer` (`sanitizer.rb`) walks a context
  value to a depth of 20, replaces recursion, `BasicObject`s and objects whose
  `to_s` raises with marker strings, records a saved record as its GlobalID,
  strips `:0x…` object ids and truncates strings at 65,536 characters. Ruby's
  `object_id` set becomes a `Set` of the objects themselves.
- **Backtrace.** `BacktraceLine::INPUT_FORMAT` (`backtrace_line.rb:5`) parses
  MRI's `path:lineno:in 'label'`. `excBacktrace` already renders a JS stack in
  that format, so the regexp ports unchanged. `[GEM_ROOT]` is `Gem.path`,
  which trails answers as the project's `node_modules`; `[PROJECT_ROOT]` is
  `Trails.root`. `get_source` (`backtrace_line.rb:98-114`) reads the lines
  around the frame from the file the frame names. See open question 2.

### 7. Dashboard

`config/routes.rb` draws a root and `resources :errors, only: [:index, :show,
:update, :destroy], path: ""`. `ErrorsController` lists errors with an Arel
aggregate (`errors_controller.rb:11-20`), paginates occurrences with a small
`Page` class the gem adapted from pagy
(`application_controller.rb:10-26`), resolves with `update!` and deletes only
a resolved error. HTTP basic auth is installed when a password is configured.
The controller forces the `:en` locale when the app allows it
(`errors_controller.rb:57-61`), since the dashboard's strings ship in English.

Actions go by their camelCase method names and files named for them by
kebab-case, per the "An action's name is its method's name" rule; the four
action names here are single words.

### 8. Views

The fourteen templates port to `.tse` one for one, including the 1,378-line
`layouts/solid_errors/_style.html.erb`, a compiled Tailwind stylesheet inside
one `<style nonce>` tag whose only dynamic part is the nonce. It is copied
verbatim, which is why this RFC sets `max-est-loc`. The layout's inline
script (`application.html.erb:43-138`) is plain browser JavaScript and is
also copied verbatim.

Template paths are kebab-case, as `packages/actionmailbox/app/views` and
actionmailer's fixtures are: `app/views/solid-errors/errors/index.html.tse`,
`app/views/solid-errors/occurrences/_backtrace-line.html.tse`,
`app/views/layouts/solid-errors/application.html.tse` and
`app/views/solid-errors/error-mailer/error-occurred.html.tse`. The names
templates and controllers pass to `render` and `layout` change with them
(`"solid-errors/errors/row"`).

### 9. Mailer

`ErrorMailer#error_occurred(occurrence, reason = nil)`
(`error_mailer.rb:17-32`) builds the subject through
`SolidErrors.email_subject`, prefixes it, and links to the dashboard through a
URL helper found by name (`occurrence_url`, `:37-41`, which rescues and
answers `nil` when the app has no mailer host). A `rescue_from StandardError`
reports a delivery failure inside `SolidErrors.without_emails`, so a failing
mail server cannot loop (`:6-10`). `without_emails` stores its flag in
`IsolatedExecutionState`, which trails forks per async block
(`IsolatedExecutionState.fork`).

### 10. Cleanup

There is no rake task and no job. Every hundredth occurrence
(`(id % 100).zero?`, `occurrence.rb:58`) deletes, in one transaction,
occurrences of resolved errors older than `destroy_after` and then resolved
errors with no occurrences left (`occurrence.rb:42-53`).

### 11. Generator

`solid_errors:install` copies `db/errors_schema.rb` and inserts six
`config.solid_errors.*` lines into `config/environments/production.rb`
(`install_generator.rb:11-28`). In trails the namespace is
`solid-errors:install`, the template is `db/errors_schema.ts` (as
`solid-cable` names `db/cable_schema.ts`), and the insertion targets
`config/environments/production.ts`, whose closing line is not Ruby's `end`.

### 12. Names

| Ruby                                     | trails                                         |
| ---------------------------------------- | ---------------------------------------------- |
| `SolidErrors.send_emails?`               | `SolidErrors.isSendEmails()`                   |
| `SolidErrors.migrated?`                  | `SolidErrors.isMigrated()`                     |
| `SolidErrors.without_emails { }`         | `SolidErrors.withoutEmails(block)`             |
| `config.solid_errors.connects_to`        | `config.solidErrors.connectsTo`                |
| `Error#resolved?`                        | `error.isResolved()`                           |
| `BacktraceLine#application?`             | `line.isApplication()`                         |
| `BacktraceLine#method`                   | `line.method`                                  |
| `Error#to_markdown`                      | `error.toMarkdown()`                           |
| `error_occurred`                         | `errorOccurred`                                |
| `Rails.error.report(e, context: {…})`    | `await Trails.error.report(e, { context: … })` |
| `rails generate solid_errors:install`    | `trails generate solid-errors:install`         |
| `"error_created.solid_errors"`           | unchanged (a notification name is data)        |
| `SOLIDERRORS_USERNAME` and its siblings  | unchanged                                      |
| `Rails.application.credentials.dig(...)` | `Trails.application.credentials.dig(...)`      |
| `error.exception_class`, `resolved_at`   | unchanged (a column reader is its column)      |
| `BacktraceLine::RAILS_ROOT`              | `BacktraceLine.TRAILS_ROOT`                    |
| `config/locales/en.yml`                  | `lib/config/locales/en.ts`                     |
| the mount's route name, `solid_errors`   | unchanged (`railtieName()`)                    |

### 13. Tests

Each gem test file is ported onto Vitest with the test names unchanged, in
the story that ports the code it covers, or in a story of its own where it
exercises several files at once. Two files have no upstream test and get a
`.trails.test.ts`: the sanitizer and `BacktraceLine`.

`test/test_backtrace.rb` does not match the gem's `Rakefile` glob
(`test/**/*_test.rb`), so upstream never runs it. It is ported anyway.

## Non-goals

- **The pre-0.4 upgrade path.** `UPGRADE.md` describes adding the
  `fingerprint` column to a v0.3 database. No trails app has one.
- **`sig/solid_errors.rbs`, `bin/`, `gemfiles/`, `images/`.** Type signatures
  for Ruby, development scripts and README screenshots.
- **Resolving frames through source maps.** The package reads the path and
  line the backtrace line names. Mapping a compiled frame back to its
  TypeScript source belongs to whatever produced the stack. See open
  question 2.
- **Adding the package to the app generator or to `--blaze`.** The starter
  pack decides its own contents.
- **Mission Control.** Still out of scope, as in the `solid-stack` RFC.
- **Browser support.** The subscriber writes to a database through
  ActiveRecord and the backtrace reads source files; the package is tested on
  Node.

## Alternatives considered

- **Run the subscriber's writes on a ruby-compat `Thread`.** It gives the
  promise an owner without touching the reporter. Rejected as the
  recommendation: Rails has no thread there, a caller still cannot wait for
  the row, and every ported test would need an invented drain call.
- **Make `ErrorReporter#report` always async.** Rejected: a caller with only
  synchronous subscribers, `Deprecation`'s `:report` behaviour among them,
  would have to become async for nothing.
- **Wrap an npm error tracker.** There is no service behind this gem; it is
  ActiveRecord models and views.
- **Fold the dashboard into trailties.** Rails has no error dashboard of its
  own; this one is the gem's.
- **Flat `lib/` layout for the `app/` files, as `solid-queue` has.** See open
  question 3.

## Rollout

1. Foundation — `solid-errors-vendor-gem`,
   `solid-errors-package-scaffold-and-parity-enrollment`.
2. Reporter prerequisites —
   `error-reporter-report-awaits-an-async-subscriber`,
   `error-reporter-callers-await-report`,
   `error-reporter-handle-and-record-rescue-an-async-block`, and the existing
   `bootstrap-initialize-error-reporter`.
3. Core — `solid-errors-module-configuration`, `solid-errors-sanitizer`,
   `solid-errors-record-and-errors-schema`, `solid-errors-backtrace-line`,
   `solid-errors-backtrace`, `solid-errors-error-model`,
   `solid-errors-occurrence-model`, `solid-errors-subscriber-report`,
   `solid-errors-engine-dummy-app-and-subscriber-tests`,
   `solid-errors-subscriber-readable-context`,
   `solid-errors-notifications-test`,
   `solid-errors-occurrence-clears-resolved-errors`.
4. Dashboard — `solid-errors-application-controller-and-page`,
   `solid-errors-routes-and-errors-controller`, then the two stories
   that need the mounted routes, `solid-errors-error-to-markdown` and
   `solid-errors-migrated-and-url-detection`; then
   `solid-errors-layout-and-style-partial`, `solid-errors-locale-file`,
   `solid-errors-errors-views`, `solid-errors-occurrences-views`,
   `solid-errors-errors-controller-test`.
5. Mailer — `solid-errors-error-mailer`, `solid-errors-error-mailer-views`,
   `solid-errors-error-mailer-test`, `solid-errors-error-mailer-preview`,
   `solid-errors-email-notifications-test`.
6. Install — `solid-errors-install-generator`,
   `solid-errors-end-to-end-in-a-generated-app`,
   `solid-errors-readme-and-guide`.

Open questions gate these stories, and each says so in its Context:

- Question 1: `error-reporter-report-awaits-an-async-subscriber`. Its two
  dependants, `error-reporter-callers-await-report` and
  `error-reporter-handle-and-record-rescue-an-async-block`, inherit the gate
  through `deps`, as does everything downstream of the engine story.
- Question 2: `solid-errors-backtrace-line`.
- Question 3: `solid-errors-vendor-gem` and
  `solid-errors-package-scaffold-and-parity-enrollment`, which between them
  set `extraLibPaths` and the on-disk layout.
- Question 4: one acceptance criterion of `solid-errors-error-to-markdown`.

Phase 5 also needs one phase-4 story: `solid-errors-error-mailer` depends on
`solid-errors-migrated-and-url-detection`, whose URL detection the mailer's
`occurrence_url` calls. Both stories that need the mounted routes are in the
`solid-errors-dashboard` cluster for that reason, so cluster burndown and
phase order agree.

Estimates total about 11,300 lines across 34 stories for about 3,800 lines
of gem source. Less the stylesheet on both sides and the three reporter
stories (820 lines, in other packages), that is about 9,100 for 2,450, or
3.7×. The `dotenv-gem-port` RFC, filed the same day, estimates about 5,000
lines for about 1,800 lines of Ruby, 2.8×. The overshoot here is intended and
has two causes:

- This gem's upstream tests cover it through the booted app, and six files
  have no test of their own or none that runs without the dummy (the
  sanitizer, `BacktraceLine`, the subscriber, both models, the generator).
  Each gets a trails test, which dotenv's spec-per-file layout did not need.
- Stories are seeded one per gem file and one per test file on purpose.
  Earlier port RFCs were seeded coarsely and grew by review-surfaced follow-up
  stories (`rack-session-gem-port` went from 5 stories to 45 and
  `actiondispatch-journey-parity` from 12 to 74), so the fidelity traps are written into acceptance criteria up
  front here. Merging stories to bring the estimate down would lose those
  criteria; do not refine it that way.

## Verification

- `pnpm parity:api` reports `solid-errors` at 100% of its files with no
  unported-files row, and `pnpm parity:test` reports all 58 gem tests matched
  (10 mailer, 9 errors controller, 6 context, 5 notifications, 5
  `to_markdown`, 4 occurrence, 4 email notifications, 3 subscriber, 3 email
  configuration, 3 migrated, 2 engine, 2 `solid_errors_test`, 1 backtrace, 1
  occurrences collection), less any parked under an operator ruling.
- `pnpm parity:promises` holds `activesupport` at or below its marks after the
  reporter stories, and `solid-errors` enters at zero `floating`, `swallowed`
  and `constructor`.
- `solid-errors-end-to-end-in-a-generated-app` passes: a generated app with
  the package installed raises in a controller action, a row appears in
  `solid_errors` with one occurrence, and `GET /solid_errors` renders it
  behind basic auth.
- No new row in any call-gate baseline, and `pnpm parity:api:extra:gate` holds
  `solid-errors` at zero unreceipted extras.

## Open questions

1. **How an async subscriber is owned.** Options: (a) `ErrorReporter#report`
   answers `null | Promise<null>`, a promise only when a subscriber answered
   one, and its callers `await` it; (b) the reporter stays synchronous and
   the subscriber runs its writes on a ruby-compat `Thread`; (c) `report` is
   always async. Recommendation: (a). It is the only option where a rejected
   write reaches the reporter's own rescue and a caller can wait for the row,
   and it leaves a reporter with synchronous subscribers exactly as it is.
   `handle` and `record` follow the same shape.
2. **What `get_source` reads.** The dashboard and `to_markdown` show the
   source lines around each application frame, read from the file the frame
   names. In a trails app the stack may name a `.ts` file or a compiled
   `.js` file, depending on how the app runs. Options: (a) read whatever file
   the frame names, with no source-map lookup; (b) resolve compiled frames
   through source maps inside the package. Recommendation: (a), with the
   end-to-end story recording which file a generated app's frames name in
   development and production.
3. **Where the `app/` files sit.** Options: (a) `lib/app/{models,controllers,mailers}/solid-errors/…`,
   autoloaded by the engine's `app/` paths, as
   `packages/actionmailbox/lib/app/controllers` is; (b) flat under `lib/`
   through `extraLibPaths`, as `solid-queue` maps
   `app/models/solid_queue/job.rb` to `lib/job.ts`, with the engine importing
   the four configuration-reading files in an initializer. Recommendation:
   (a), because Design §4's load order then comes from the engine's ordinary
   autoloading and not from a hand-kept list. The vendor and scaffold stories
   set `extraLibPaths` to match.
4. **The code fence in `to_markdown`.** `error.rb:80` opens each source
   excerpt with a `ruby` fence. The source it quotes is the app's, which in
   trails is TypeScript. Options: (a) `ts`, a receipted one-token change like
   `pnpm add` for `yarn add`; (b) keep `ruby`. Recommendation: (a).

## Changelog

- 2026-12-09: initial RFC
