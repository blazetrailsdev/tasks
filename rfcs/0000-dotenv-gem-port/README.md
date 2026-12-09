---
rfc: "0000-dotenv-gem-port"
title: "@blazetrails/dotenv: port dotenv-rails so .env files load at boot"
status: draft
created: 2026-12-09
updated: 2026-12-09
owner: "@deanmarano"
packages:
  - dotenv
  - ruby-compat
  - trailties
  - rake
  - scripts
clusters:
  - dotenv-foundation
  - dotenv-ruby-compat
  - dotenv-parser
  - dotenv-core
  - dotenv-trails
---

<!-- Unnumbered until merge: copy this dir to `rfcs/0000-your-slug`, keep `rfc:`
     as 0000-your-slug and the H1 below number-free. `scripts/finalize-rfc.mjs`
     swaps 0000 for the assigned number at merge. Never use a `draft-` prefix —
     `draft` is a lifecycle status, not a dir prefix (see top-level README). -->

# RFC — @blazetrails/dotenv: port dotenv-rails so .env files load at boot

## Summary

A Rails developer adds `gem "dotenv-rails"` (or `gem "dotenv"`, which is the
same thing in a Rails app) and `.env` files load at boot with no other change.
This RFC ports dotenv-rails 3.2.0, the latest 3.x, as `@blazetrails/dotenv`,
so a trails developer runs `pnpm add @blazetrails/dotenv` and gets the same
thing: the same file format, the same
`.env.<env>.local` / `.env.local` / `.env.<env>` / `.env` cascade, the same
`Dotenv.load` / `overwrite` / `parse` / `require_keys` API, and the same
railtie that loads the files in `before_configuration`.

The target is the Rails integration. dotenv-rails is the dotenv gem plus a
hard dependency on railties, so the port is the part of the dotenv gem a
Rails app runs, with trailties required. The gem's command-line tool,
template writer and rake task are not ported.

## Motivation

Verified on 2026-12-09:

- trails has no `.env` loader. `grep -rn dotenv rfcs` in the tasks repo finds
  no RFC or story, and there is no `packages/dotenv` and no `vendor/dotenv`.
- The generated app already ignores the files a loader would read: Rails'
  `gitignore.tt:10-11` and `dockerignore.tt:10-11`
  (`vendor/rails/v8.0.5.2/railties/lib/rails/generators/rails/app/templates/`)
  carry `/.env*`, and trails mirrors both
  (`packages/trailties/lib/generators/trails/app/templates/gitignore.tt:11-12`,
  `dockerignore.tt:7-8`).
- The boot mechanism a gem port needs already exists. The generated
  `config/application.ts` runs `await Bundler.require(...Trails.groups())`
  (`packages/trailties/lib/generators/trails/app/templates/config/application.ts.tt:12`)
  before it defines the application class, and `Bundler.require`
  (`packages/ruby-compat/lib/bundler.ts:39-82`) imports the `.` entry of every
  `@blazetrails/*` package in the app's `dependencies`.
  `Trails.Application.register` then runs the `before_configuration` load
  hooks (`packages/trailties/lib/application.ts:126-135`), which is where
  `Dotenv::Rails` loads its files (`lib/dotenv/rails.rb:107`).
- Node's built-in loader does not have dotenv's semantics. `util.parseEnv` and
  `node --env-file`, tested on Node 20.19, handle comments, `export`, quotes
  and multi-line values. They leave `${VAR}` and `$(cmd)` literal, have no
  overwrite mode, and know nothing of the per-environment cascade.

The gem is small: 780 lines under `lib/` in 17 files and 1,273 lines of specs
in 7 files plus one Minitest file. Less the unported command-line files and
their spec, the port covers 670 and 1,135. Citations of the form
`vendor/dotenv/v3.2.0/...` in this RFC and its stories name the path the tree
will have once `dotenv-vendor-gem` lands; line numbers were read from the
`v3.2.0` tag of `https://github.com/bkeepers/dotenv`.

## Design

### 1. One package, ported outright

`@blazetrails/dotenv` is a port of the `dotenv` gem, file for file, under
`packages/dotenv/lib/`. Two decisions are already made by the operator:

- **The gem's parser is ported, not Node's.** `Dotenv::Parser` and both
  substitution modules are ported line for line. `util.parseEnv` is not a
  base, for the reasons under Motivation.
- **The npm `dotenv` package is not wrapped.** The gem-backed-ports rule covers
  gems that front an external service. dotenv is pure Ruby with no service
  behind it, and npm `dotenv`'s parsing rules differ from the gem's.

`dotenv-rails` is a second gemspec over the same repository. Its only file is
`lib/dotenv-rails.rb`, one line, `require "dotenv"`, and its gemspec adds two
dependencies: `dotenv` at the same version and `railties >= 6.1`
(`dotenv-rails.gemspec:12-13`). The railtie itself ships in the `dotenv` gem
(`lib/dotenv/rails.rb`), loaded by
`require "dotenv/rails" if defined?(Rails::Railtie)` (`lib/dotenv.rb:151`).

So, by operator ruling on 2026-12-09, there is one trails package,
`@blazetrails/dotenv`, and it is the dotenv-rails port:
`@blazetrails/trailties` and `@blazetrails/activesupport` are regular
dependencies, as railties is of dotenv-rails. Using the package outside a
trails app is not a goal.

### 2. Names

Names follow `docs/ruby-ts-conventions.md`. The ones worth stating up front:

| Ruby                                    | trails                                      |
| --------------------------------------- | ------------------------------------------- |
| `Dotenv.load!` / `overwrite!`           | `Dotenv.loadBang` / `overwriteBang`         |
| `Dotenv.overload` / `overload!`         | aliases of `overwrite` / `overwriteBang`    |
| `Dotenv.require_keys`                   | `Dotenv.requireKeys`                        |
| `Dotenv::Rails` (`lib/dotenv/rails.rb`) | `Dotenv.Trails` (`lib/trails.ts`)           |
| `Dotenv::Railtie` (`rails.rb:110`)      | `Dotenv.Trailtie`                           |
| `lib/dotenv/rails-now.rb`               | `lib/trails-now.ts`                         |
| `ENV["RAILS_ROOT"]` (`rails.rb:58`)     | `ENV["TRAILS_ROOT"]`                        |
| `config.dotenv`                         | `config.dotenv`, an `OrderedOptions`        |
| `overwrite: :warn` (`dotenv.rb:104`)    | `overwrite: "warn"`                         |
| `load(*filenames, overwrite:, ignore:)` | `load(...filenames, { overwrite, ignore })` |

The splat and the trailing keywords are told apart by type (strings against a
plain object), which is the "optional positional before trailing options" rule
in trails' `CLAUDE.md`.

### 3. Everything stays synchronous

Every public method of the gem is synchronous, and the boot path depends on
it: `Application.register` calls `runLoadHooks("before_configuration", …)` and
does not await the result (`packages/trailties/lib/application.ts:133`), and
the next statement in a generated `config/application.ts` already reads
configuration. The port keeps the whole API synchronous:

- File reads use ruby-compat's synchronous `File.read` / `File.open`
  (`packages/ruby-compat/lib/file.ts:582-684`).
- `Substitutions::Command` runs its command with a synchronous spawn. Ruby's
  backtick blocks, and ruby-compat's `rbFBackquote`
  (`packages/ruby-compat/lib/kernel-system.ts:101`) is async, so
  `ruby-compat-synchronous-backquote` adds the synchronous form over
  `ChildProcessAdapter#spawnSync`, which rake and thor already call for
  their backticks (`packages/rake/lib/application.ts:411`,
  `packages/thor/lib/shell/terminal.ts:36`). See open question 1.
- `Dotenv.modify` takes a block that may be async in a test. It returns what
  `Monitor#synchronize` returns (`packages/ruby-compat/lib/monitor.ts:231`,
  `T | Promise<T>`), and restores `ENV` after the block settles.

### 4. `ENV`

`ENV` is ruby-compat's `env` mirror, written through `setEnv`
(`packages/ruby-compat/lib/process-adapter.ts:102`, `:752`), which also writes
the host's `process.env`. A value dotenv loads is therefore visible to code
that reads `process.env` directly. Reads use the native forms (`ENV[key]`,
`Object.hasOwn(ENV, key)`, `Object.keys(ENV)`, `{ ...ENV }`). `ENV.update` with
its conflict block (`dotenv.rb:101`) and `ENV.replace` (`dotenv.rb:91`) have no
native form and no ruby-compat port today; `ruby-compat-env-update-and-replace`
adds them.

### 5. Regexps

Three patterns need care, and each is an acceptance criterion in its story:

- `Parser::LINE` (`parser.rb:16-34`) is an `/x` pattern using `\A`, `\z`,
  `\s` and `\w`. JS has no `/x`, anchors lines only under the `m` flag, and
  its `\s` and `\w` are different sets from Onigmo's on a UTF-8 String.
- `Variable::VARIABLE` (`substitutions/variable.rb:12-19`) is `/xi`.
- `Command::INTERPOLATED_SHELL_COMMAND` (`substitutions/command.rb:11-21`)
  matches balanced parentheses with a recursive subexpression call,
  `\g<cmd>`. JS regular expressions cannot recurse. The port matches the
  prefix with a regexp and scans the balanced group by hand in a
  module-private function, receipted as a language shortcoming.

### 6. The railtie

`Dotenv.Trails` extends `Trailtie` and is `rails.rb` line for line: the
`config.dotenv` options, the file cascade
(`.env.<env>.local`, `.env.local` unless `env.test?`, `.env.<env>`, `.env`,
`rails.rb:31-36`), `load`, `overload`, `root`, `logger=`, the rake-aware `env`
(`rails.rb:73-80`), the three initializers and
`config.before_configuration { load }`. The Spring subscriber
(`rails.rb:13-18`) is guarded by `defined?(Spring)` and is ported with that
guard as a `TopLevel.Spring` read; Spring itself is not ported.

Because trailties is a regular dependency, `Rails::Railtie` is always defined
where `lib/dotenv.rb:151` asks, and the guarded `require` is a static
`import "./trails.js"` at the end of `lib/dotenv.ts`. `Bundler.require`
imports the entry, the entry imports the railtie, the railtie registers its
`before_configuration` hook, and `Application.register` runs it. No top-level
`await` and no boot step is involved.

That is not the shape `gem-main-file-requires-its-railtie-when-rails-is-defined`
(in the `trailties-surfaced-deviations` RFC) needs for rack-attack, jbuilder
and geared-pagination, whose gems treat Rails as optional. This RFC does not
depend on that story.

### 7. Tests

Each spec file is ported onto Vitest with the test names unchanged, in the
story that ports the code it covers. The specs are RSpec; `parity:test`
already reads RSpec (`rack-attack`, `chunky-png` and `rqrcode` are enrolled
with a `spec` test path), including description-less examples such as
`diff_spec.rb`'s `it { … }`
(`packages/parity/lib/test-compare/extract-ruby-tests.rb:851`).

### 8. The app generator

Nothing changes. Rails' app generator does not add dotenv to the Gemfile, and
the gem ships no generator (`lib/` has no `generators/` directory). The
`/.env*` ignore lines Rails generates are already mirrored (see Motivation).

## Non-goals

- **`Dotenv::CLI`, `Dotenv::EnvTemplate`, `bin/dotenv` and `dotenv/tasks`:**
  not ported, by operator ruling on 2026-12-09. A Rails app never runs them
  (`cli.rb`, `template.rb` and `tasks.rb` are required only by `bin/dotenv` or
  by a Rakefile that asks for them), and `cli_spec.rb` goes with them. Their
  unported-files rows are permanent;
  `dotenv-package-scaffold-and-parity-enrollment` records them.
- **Use without trailties:** the package depends on trailties, as dotenv-rails
  depends on railties. A script that only wants `Dotenv.load` still works, but
  loading trailties with it is accepted.
- **A second package for the bare `dotenv` gem:** decided against by the
  operator; see Design §1.
- **Wrapping npm `dotenv` or `util.parseEnv`:** decided by the operator; see
  Design §1.
- **Porting Spring, ClimateControl or IceAge:** the gem only checks whether
  they are defined (`rails.rb:14`, `:37`). The port keeps the checks.
- **Browser support:** a browser has no files and no process environment to
  load into. The package is Node-only.
- **`benchmark/`:** the gem's `parse_ips.rb` / `parse_profile.rb` are
  development scripts outside `lib/`.
- **Replacing `node --env-file`:** an app that does not need the gem's
  semantics can already run `node --env-file=.env`. The README says so
  (`dotenv-readme-and-env-file-guide`).

## Alternatives considered

- **Build on `util.parseEnv`:** rejected by the operator. It has no `${VAR}` or
  `$(cmd)` substitution, no overwrite mode and no cascade, so the port would be
  a second parser layered over the first.
- **Wrap npm `dotenv`:** rejected by the operator. Different parsing rules, and
  nothing of the railtie.
- **Two packages, as the two gemspecs:** rejected by the operator. A
  `@blazetrails/dotenv` with no trailties plus a thin trails package is more
  scaffolding for the same behaviour in a trails app.
- **One package with trailties optional:** the first draft of this RFC.
  Rejected by the operator: it made the railtie a conditional load, which
  cannot be a static import or a top-level `await`
  (`scripts/test-deps/yaml-optional-dependency.test.ts`), and tied the goal to
  a story in another RFC.
- **An async `Dotenv.load`:** rejected. `rbFBackquote` being async would make
  `Parser#call`, `Environment`'s constructor, `Dotenv.load` and the railtie's
  `load` async, and `before_configuration` is not awaited
  (`application.ts:133`), so the first configuration read would run before the
  files had loaded.
- **Put the cascade in trailties:** rejected. Rails has no `.env` support of
  its own; the cascade is the gem's (`rails.rb:31-36`).

## Rollout

1. Foundation — `dotenv-vendor-gem`,
   `dotenv-package-scaffold-and-parity-enrollment`.
2. ruby-compat prerequisites — `ruby-compat-env-update-and-replace`,
   `ruby-compat-synchronous-backquote`,
   `ruby-compat-script-error-and-syntax-error`.
3. Parser — `dotenv-substitutions-variable-and-command`,
   `dotenv-parser-and-parser-spec`.
4. Core — `dotenv-diff`, `dotenv-environment`, `dotenv-load-and-overwrite`,
   `dotenv-parse-require-keys-instrumenter-and-unicode-specs`,
   `dotenv-save-restore-modify`.
5. Railtie — `dotenv-trails-railtie`, `dotenv-log-subscriber`,
   `dotenv-autorestore`, `dotenv-load-entry-and-bundler-require-boot`.
6. Docs — `dotenv-readme-and-env-file-guide`.

Phase 5's last story is the one that delivers the goal; phases 1–4 are its
dependency chain, and every story in the chain is in this RFC.

Three stories wait on an open question and say so in their Context:
`ruby-compat-synchronous-backquote` (question 1), `dotenv-autorestore`
(question 2) and `ruby-compat-script-error-and-syntax-error` (question 4).
Question 3 decides one acceptance criterion of `dotenv-save-restore-modify`.

Estimates total about 5,000 lines for about 1,800 lines of Ruby (670 under
`lib/`, 1,135 of specs and tests), the 2–3× ratio recent gem ports have
measured.

## Verification

- `pnpm parity:api` reports `dotenv` at 100% of its ported files, with
  permanent unported-files rows for `cli.rb`, `template.rb` and `tasks.rb`
  and no other, and `pnpm parity:test` reports every example in the six
  ported spec files and `test/autorestore_test.rb` matched (154 examples: 58
  parser, 43 `Dotenv`, 22 railtie, 20 diff, 9 log subscriber, 2 environment,
  less any parked under an operator ruling, plus the 2 autorestore tests).
- The boot test in `dotenv-load-entry-and-bundler-require-boot` passes: a
  generated app with `@blazetrails/dotenv` in `dependencies` and a `.env` file
  sees the value in `ENV` and in `process.env` inside its `Application` class
  body, with no line of app code naming dotenv.
- No new row in any call-gate baseline, and `pnpm parity:api:extra:gate` holds
  `dotenv` at zero unreceipted extras.

## Open questions

1. **Synchronous shell-out.** `$(cmd)` substitution needs a synchronous
   backtick. Options: (a) add a synchronous form to ruby-compat beside
   `rbFBackquote`, sharing `rbExecargNew` and setting `$?`; (b) have
   `Substitutions::Command` call `getChildProcess().spawnSync("sh", ["-c", …])`
   directly, as rake does; (c) make the API async. Recommendation: (a). It is
   what Ruby's backtick does, (c) breaks the boot path (Design §3), and an
   existing story already asks for it:
   `thor-terminal-dynamic-width-needs-backtick-with-inherited-stdin`, whose
   two callers are synchronous. This RFC's PR rewrites that story to depend
   on `ruby-compat-synchronous-backquote` and to hold thor's call-site change
   only, so the port has one owner. The name of the synchronous form is part
   of the question.
2. **`autorestore`'s RSpec arm.** `autorestore.rb:3-11` hooks RSpec when it is
   defined; `:13-29` hooks `ActiveSupport::TestCase`. trails tests run on
   Vitest. Options: (a) port the `ActiveSupport` arm as written and translate
   the RSpec arm onto Vitest's `beforeAll` / `afterEach` when Vitest is the
   running framework; (b) port only the `ActiveSupport` arm and drop the RSpec
   one. Recommendation: (a), since the RSpec arm is the gem's "the app's test
   framework" arm and without it `autorestore: true` does nothing in a trails
   app's Vitest suite.
3. **Stubbing `ENV`.** `dotenv_spec.rb:377` ("can save and restore stubbed
   ENV") replaces the `ENV` constant with a Hash through `stub_const`. `ENV` in
   trails is an imported binding. Options: (a) port it with `vi.mock` of the
   process-adapter module; (b) park it as `it.skip` under a `PERMANENT-SKIP:`
   line. Recommendation: try (a) in `dotenv-save-restore-modify`; (b) needs an
   operator ruling.
4. **`FormatError`'s superclass.** `Dotenv::FormatError < SyntaxError`
   (`parser.rb:6`), and Ruby's `SyntaxError` is a `ScriptError`, not a
   `StandardError`. ruby-compat has no `SyntaxError` or `ScriptError` class
   (`NotImplementedError` and `LoadError`, both `ScriptError`s in Ruby, extend
   `Exception` directly), and JS has a native `SyntaxError`. Options: (a) add
   both classes to ruby-compat (`ruby-compat-script-error-and-syntax-error`);
   (b) extend the native JS `SyntaxError`. Recommendation: (a), so a bare
   `rescue` does not catch it, as in Ruby.

Resolved by the operator on 2026-12-09: the package is the dotenv-rails port
with trailties required (Design §1, §6), it is named `@blazetrails/dotenv`,
and the CLI, template writer and rake task are not ported (Non-goals).

## Changelog

- 2026-12-09: initial RFC
- 2026-12-09: retargeted at dotenv-rails by operator ruling: trailties is a
  required dependency, and the CLI, template writer and rake task are not
  ported
