---
title: "Port SolidErrors::BacktraceLine"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-core
packages: ["solid-errors"]
deps: ["solid-errors-package-scaffold-and-parity-enrollment"]
deps-rfc: []
est-loc: 380
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §6 and open question 2.
`vendor/solid_errors/v0.9.1/app/models/solid_errors/backtrace_line.rb:1-116`,
adapted by the gem from honeybadger-ruby.

- `:5` — `INPUT_FORMAT`, quoted below.
- `:6-13` — `STRING_EMPTY`, `GEM_ROOT`, `PROJECT_ROOT`, the two caches,
  `RELATIVE_ROOT`, `RAILS_ROOT = ::Rails.root.to_s.dup.freeze`, `ROOT_REGEXP`.
- `:14-27` — `BACKTRACE_FILTERS`, three lambdas applied in order: replace each
  `Gem.path` entry with `[GEM_ROOT]` (cached per line), replace a leading
  project root with `[PROJECT_ROOT]` (cached per root, per line), strip a
  leading `./`.
- `:29-32` — readers `file`, `number`, `method`, `filtered_file`,
  `filtered_number`, `filtered_method`, `unparsed_line`.
- `:39-52` — `self.parse(unparsed_line, opts = {})`.
- `:54-65` — `initialize`, eight positionals, three defaulting to earlier
  ones.
- `:68-83` — `to_s`, `==`, `inspect`, `application?`.
- `:85-87` — `source`, memoised.
- `:98-114` — private `get_source(file, number, radius = 2)`.

```ruby
INPUT_FORMAT = %r{^((?:[a-zA-Z]:)?[^:]+):(\d+)(?::in [`']([^']+)')?$}
```

The gem has no test file for the class. `test_backtrace.rb`,
`error_to_markdown_test.rb:28-37` and `errors_controller_test.rb:58-80` reach
it through `Backtrace`, the model and the views.

## Acceptance criteria

- [ ] The class is ported method for method. `RAILS_ROOT` and `ROOT_REGEXP`
      are read from `Trails.root` when the module is evaluated, as in Ruby,
      so the file is not imported from the package entry (RFC §4). The
      constant is `TRAILS_ROOT`, by the `RAILS` → `TRAILS` token rename
      (`docs/ruby-ts-conventions.md:157-159`); the `[PROJECT_ROOT]` marker is
      data and is unchanged.
- [ ] `INPUT_FORMAT` matches what `excBacktrace`
      (`packages/ruby-compat/lib/backtrace-location.ts:142`) renders:
      `path:lineno:in 'label'`, a frame with no label, and a Windows drive
      prefix. Ruby's `^` / `$` are line anchors; the input is one line, and
      the port says which JS flags it uses.
- [ ] `parse` keeps both match sets: `file` / `number` / `method` from the
      unparsed line and the `filtered_*` three from the filtered line, with
      `[].freeze` standing in for a failed match (every group `nil`). `number`
      stays a string, as a match group is.
- [ ] `opts.fetch(:source_radius, 2)` is a `fetch`, not `??`: a stored `nil`
      is passed through.
- [ ] The `Gem.path` filter is guarded by `defined?(Gem)` in Ruby; `Gem` is
      always defined in ruby-compat, and the guard is ported as written or
      dropped with a receipt.
- [ ] The gem-root filter runs before the project-root filter. In a pnpm app
      `Gem.path` is `<cwd>/node_modules`, which is inside the project root,
      so the order is what keeps a dependency's frame out of
      `[PROJECT_ROOT]`. A test pins a `node_modules/.pnpm/…` frame as
      `[GEM_ROOT]` and not an application line.
- [ ] `application?` answers a value in Ruby (`=~` gives an index or `nil`);
      it is `isApplication()` and answers a boolean only if every caller
      reads it as one (`Backtrace#initialize`'s `select`, two templates).
- [ ] `==` compares `to_s`; it is the `rbEqual` hook the conventions table
      names, not a JS `equals` of the port's own.
- [ ] `get_source` reads through ruby-compat's `File`: `{}` when the file is
      `nil` or missing, else a number-to-line object of up to
      `before + 1 + after` lines. The `start = 0 and before = 1 if start <= 0`
      line is ported exactly, including that `before = 1` runs only when
      `start = 0` is truthy, which in Ruby it always is.
- [ ] `get_source` reads the path the frame names with no source-map lookup
      (open question 2's recommendation). If the operator rules for
      source-map resolution, file it as its own story; it does not block this
      one.
- [ ] `test/backtrace-line.trails.test.ts` covers `parse` on the three line
      shapes, each filter, `application?` for a project frame, a
      `[PROJECT_ROOT]/vendor` frame and a gem frame, `to_s`, `inspect`, and
      `source` at the top of a file, the middle and past the end.

## Verification

```sh
pnpm vitest run packages/solid-errors/test/backtrace-line.trails.test.ts
pnpm parity:changed
```
