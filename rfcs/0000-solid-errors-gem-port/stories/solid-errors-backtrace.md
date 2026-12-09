---
title: "Port SolidErrors::Backtrace and test_backtrace"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-core
packages: ["solid-errors", "ruby-compat"]
deps: ["solid-errors-backtrace-line"]
deps-rfc: []
est-loc: 240
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §6. `vendor/solid_errors/v0.9.1/app/models/solid_errors/backtrace.rb:1-49`.

- `:5` — readers `lines`, `application_lines`.
- `:7-15` — `self.parse(ruby_backtrace, opts = {})`: `to_a`, parse each line
  through `BacktraceLine.parse(unparsed_line.to_s, opts)`, `compact`, `new`.
- `:17-20` — `initialize(lines)`, which also selects `application_lines`.
- `:25-28` — `to_ary` (first 1,000 lines as
  `{number:, file:, method:, source:}`), aliased `to_a`.
- `:33-43` — `as_json`, `to_s`, `inspect`.

Test: `vendor/solid_errors/v0.9.1/test/test_backtrace.rb:6-9`, one test,
`test_backtrace`: `SolidErrors::Backtrace.parse(caller(0)).to_a`, and
`backtrace[0][:method]` includes `"test_backtrace"`. The gem's `Rakefile`
globs `test/**/*_test.rb`, so upstream never runs this file.

## Acceptance criteria

- [ ] The class is ported method for method. `parse` takes anything `to_a`
      accepts, including `nil`: `Occurrence#parsed_backtrace` passes
      `backtrace&.split("\n")`, and `nil.to_a` is `[]`.
- [ ] `to_ary` and `to_a` are one function under two names, with keys
      `number`, `file`, `method`, `source`.
- [ ] `to_s` joins the lines with `"\n"` through each line's `to_s`, and
      `inspect` is `"<Backtrace: <Line:…>, …>"`.
- [ ] `test_backtrace` is ported under its name at the path the scaffold
      story recorded. `caller(0)` includes the calling frame itself;
      `rbFCaller` (`packages/ruby-compat/lib/backtrace-location.ts:200`) takes
      no argument today and answers the frames above its caller, which is
      `caller(1)`. This story adds Ruby's `start` parameter (default 1,
      `vendor/ruby/v3.3.11/vm_backtrace.c:1233`) so `rbFCaller(0)` is
      `caller(0)`, with a ruby-compat test for 0, 1 and 2.
- [ ] The first frame's label is the test function's name. Vitest runs a
      test body as an anonymous arrow, so the body is a function named
      `test_backtrace`, and the PR says so.
- [ ] `parity:test` credits the test even though its Ruby file is not named
      `*_test.rb`; if it does not, the gap is filed against the parity
      package and named here.

## Verification

```sh
pnpm vitest run packages/solid-errors/test -t "backtrace"
pnpm parity:test
```
