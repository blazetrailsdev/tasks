---
title: "Port Dotenv::Substitutions::Variable and ::Command"
status: in-progress
updated: 2026-12-21
rfc: "0287-dotenv-gem-port"
cluster: dotenv-parser
packages: ["dotenv"]
deps: ["dotenv-package-scaffold-and-parity-enrollment", "ruby-compat-synchronous-backquote"]
deps-rfc: []
est-loc: 260
priority: null
pr: trails#11660
claim: "2026-12-21T13:12:33Z"
assignee: "ruby-compat-synchronous-backquote"
blocked-by: null
closed-reason: null
---

## Context

RFC §5. The two substitution modules `Dotenv::Parser` applies to every value
that is not single-quoted (`vendor/dotenv/v3.2.0/lib/dotenv/parser.rb:11-14`,
`:91`). Each is a module whose only member is a singleton `call(value, env)`.

`vendor/dotenv/v3.2.0/lib/dotenv/substitutions/variable.rb:1-37`:

- `VARIABLE` (`:12-19`) is `/xi`: an optional backslash, `$`, a negative
  lookahead for `(`, an optional `{`, an optional `[A-Z0-9_]+`, an optional
  `}`.
- `call` (`:21-33`) is a `gsub` with a block over three arms: an escaped match
  answers `variable[1..]`; a match with a name answers
  `env[match[3]] || ENV[match[3]] || ""`; anything else answers the match
  unchanged.

`vendor/dotenv/v3.2.0/lib/dotenv/substitutions/command.rb:1-41`:

- `INTERPOLATED_SHELL_COMMAND` (`:11-21`) is an optional backslash, `$`, and a
  named group `cmd` that matches balanced parentheses by calling itself,
  `(?:[^()]|\g<cmd>)+`.
- `call` (`:23-37`) strips the outer parentheses with `[1..-2]`, answers
  `$LAST_MATCH_INFO[0][1..]` for an escaped match, and otherwise runs
  `` `#{Variable.call(command, env)}`.chomp ``.

The gem has no spec file for either module; `parser_spec.rb` covers both, and
lands in `dotenv-parser-and-parser-spec`.

## Acceptance criteria

- [ ] `lib/substitutions/variable.ts` and `lib/substitutions/command.ts` each
      export a plain-object module with a `call` member, so the parser's
      `proc.call(value, @hash)` is a member call on a non-function.
- [ ] `env[match[3]] || ENV[match[3]] || ""` is ported with Ruby truthiness: an
      empty-string value in `env` is used and does not fall through to `ENV`.
- [ ] `VARIABLE` keeps the `i` flag and its lookahead; the `/x` layout is
      dropped, not emulated.
- [ ] `INTERPOLATED_SHELL_COMMAND`'s recursion is a module-private balanced
      scan that matches what the Ruby pattern matches: the leftmost `$(`, with
      at least one character or nested group inside, and no match when the
      parentheses do not balance. It carries a `@noRailsEquivalent PERMANENT`
      receipt.
- [ ] The command runs through the synchronous backtick from
      `ruby-compat-synchronous-backquote`, and `.chomp` removes one trailing
      `\n`, `\r\n` or `\r` only.
- [ ] `test/substitutions.trails.test.ts` calls both modules directly: an
      escaped variable, `${VAR}` and `$VAR`, a name found in `env` before
      `ENV`, an undefined name, a bare `$`, `$(echo hi)`, nested parentheses
      `$(echo "$(echo hi)")`, an escaped `\$(…)`, and a variable inside a
      command. Each expectation is checked against `ruby` 3.3.11 running the
      gem's own module.

## Verification

```sh
pnpm vitest run packages/dotenv/test/substitutions.trails.test.ts
pnpm parity:api:calls && pnpm parity:api:calls:args
```
