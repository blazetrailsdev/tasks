---
title: "Port Dotenv::CLI, Dotenv::EnvTemplate, bin/dotenv and cli_spec.rb"
status: draft
updated: 2026-12-09
rfc: "0000-dotenv-gem-port"
cluster: dotenv-tooling
packages: ["dotenv", "ruby-compat"]
deps: ["dotenv-load-and-overwrite"]
deps-rfc: []
est-loc: 520
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC open question 5. `vendor/dotenv/v3.2.0/lib/dotenv/cli.rb:1-59`,
`vendor/dotenv/v3.2.0/lib/dotenv/template.rb:1-44`,
`vendor/dotenv/v3.2.0/bin/dotenv:1-4` and
`vendor/dotenv/v3.2.0/spec/dotenv/cli_spec.rb:1-138` (15 examples).

`CLI < OptionParser` (`cli.rb:8`):

- `initialize(argv = [])` (`:11-49`) dups `argv`, sets `@filenames`,
  `@ignore`, `@overwrite`, calls `super("Usage: dotenv [options]")`, adds a
  separator, and declares `-f FILES` (coerced with `Array`), `-i/--ignore`,
  `-o/--overwrite`, `--overload`, `-h/--help` (prints and exits),
  `-v/--version` (prints `"dotenv #{Dotenv::VERSION}"` and exits) and
  `-t/--template=FILE`, then `order!(@argv)`.
- `run` (`:51-57`): `Dotenv.load(*@filenames, overwrite:, ignore:)`, `abort
e.message` on `Errno::ENOENT`, else `exec(*@argv)` unless `@argv` is empty.

`EXPORT_COMMAND` and `EnvTemplate` (`template.rb:2-43`): `create_template`
writes `"#{@env_file}.template"`, copying comments, writing `VAR=VAR` (or
`export VAR=VAR`) for a line `Parser::LINE` matches, and a blank line for a
blank one; private `is_comment?`, `var_defined?`, `line_blank?`.

Examples: loads from .env by default; loads from file specified by -f; dies if
file specified by -f doesn't exist; ignores missing files when --ignore flag
given; loads from multiple files specified by -f; does not consume non-dotenv
flags by accident; does not consume dotenv flags from subcommand; does not
mess with quoted args; and under "templates a file specified by -t" —
templates variables; templates variables with export prefix; templates
multi-line variables; ignores blank lines; ignores comments; ignores comments
with =; ignores comments with leading spaces.

ruby-compat has `OptionParser` (`packages/ruby-compat/lib/optparse.ts:218`,
471 lines) and `exec` on the process adapter
(`packages/ruby-compat/lib/process-adapter.ts:83`).

## Acceptance criteria

- [ ] `lib/cli.ts` is `class CLI extends OptionParser` with a public
      constructor, and `lib/template.ts` ports `EnvTemplate`; `is_comment?`
      and `var_defined?` follow the predicate rules (the `parity:api:predicates` gate), noting `var_defined?` answers the key, not a
      boolean.
- [ ] Whatever `OptionParser` lacks for this class is added to ruby-compat
      with its `vendor/ruby/v3.3.11/lib/optparse.rb` citation: `Array`
      coercion of `-f a,b`, `order!` stopping at the first non-option,
      `separator`, and `--template=FILE`. If that is more than about 150
      lines, it is filed as its own ruby-compat story and this one depends on
      it.
- [ ] `run` aborts with the `Errno::ENOENT` message (the spec expects
      `SystemExit` matching `/No such file/`) and execs the remaining
      arguments unchanged, quoted arguments included.
- [ ] `package.json` has a `bin` entry `dotenv` that runs
      `new CLI(ARGV).run()`. The name collides with npm `dotenv-cli`'s binary
      only if both are installed; the README notes it.
- [ ] `line.match(EXPORT_COMMAND)` is ported as written: a substring match on
      `"export "` anywhere in the line.
- [ ] The 15 examples are ported to `test/cli.test.ts`; the template examples
      write to a temporary directory and remove what they wrote.

## Verification

```sh
pnpm vitest run packages/dotenv/test/cli.test.ts
pnpm parity:changed
```
