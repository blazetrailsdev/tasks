---
title: "Port Dotenv::Parser and parser_spec.rb"
status: in-progress
updated: 2026-12-21
rfc: "0287-dotenv-gem-port"
cluster: dotenv-parser
packages: ["dotenv"]
deps: ["dotenv-substitutions-variable-and-command", "ruby-compat-script-error-and-syntax-error"]
deps-rfc: []
est-loc: 580
priority: null
pr: trails#11674
claim: "2026-12-21T16:20:25Z"
assignee: "dotenv-diff-spec-description-less-expect-examples"
blocked-by: null
closed-reason: null
---

## Context

RFC §5. `vendor/dotenv/v3.2.0/lib/dotenv/parser.rb:1-109` and
`vendor/dotenv/v3.2.0/spec/dotenv/parser_spec.rb:1-319` (58 examples).

The class:

- `FormatError < SyntaxError` (`:6`), over the class
  `ruby-compat-script-error-and-syntax-error` adds (open question 4).
- `@substitutions` and its `attr_reader`, and `Parser.call(...)`, which is
  `new(...).call` (`:11-14`, `:38-44`).
- `LINE` (`:16-34`) and `QUOTED_STRING` (`:36`, `/m`).
- `initialize(string, overwrite: false)` (`:46-51`) normalises `\r\n?` to
  `\n`.
- `call` (`:53-71`): `@string.scan(LINE)` reading `$LAST_MATCH_INFO`, with
  three arms — an existing key takes `ENV`'s value; `export KEY` with no value
  raises `FormatError` `"Line #{match.to_s.inspect} has an unset variable"`
  unless the key is already in `@hash`; otherwise `parse_value`.
- Private `existing?` (`:76-78`), `parse_value` (`:80-95`),
  `unescape_characters` (`:97-99`), `expand_newlines` (`:101-107`).

The spec's examples, in order (`parser_spec.rb:8-315`): parses unquoted values;
parses unquoted values with spaces after seperator; parses unquoted escape
characters correctly; parses values with spaces around equal sign; parses
values with leading spaces; parses values with following spaces; parses double
quoted values; parses double quoted values with following spaces; parses single
quoted values; parses single quoted values with following spaces; parses
escaped double quotes; parses empty values; expands variables found in values;
parses variables wrapped in brackets; expands variables from ENV if not found
in .env; expands variables from ENV if found in .env during load; doesn't
expand variables from ENV if in local env in overwrite; expands undefined
variables to an empty string; expands variables in double quoted strings; does
not expand variables in single quoted strings; does not expand escaped
variables; parses yaml style options; parses export keyword; allows export line
if you want to do it that way; allows export line if you want to do it that way
and checks for unset variables; escapes \n in quoted strings; expands \n and \r
in quoted strings with DOTENV_LINEBREAK_MODE=legacy in current file; expands \n
and \r in quoted strings with DOTENV_LINEBREAK_MODE=legacy in ENV; parses
variables with "." in the name; strips unquoted values; ignores lines that are
not variable assignments; ignores empty lines; does not ignore empty lines in
quoted string; ignores inline comments; allows # in quoted value; allows # in
quoted value with spaces after seperator; ignores comment lines; ignores
commented out variables; ignores comment; includes variables without values;
parses # in quoted values; parses # in quoted values with following spaces;
parses empty values (a second example of that name, `:214`); allows multi-line
values in single quotes; allows multi-line values in double quotes; then the
shell block (`:256-313`): parses shell commands interpolated in $(); allows
balanced parentheses within interpolated shell commands; doesn't interpolate
shell commands when escape says not to; is not thrown off by quotes in
interpolated shell commands; handles parentheses in variables in commands;
handles command to variable to command chain; supports carriage return;
supports carriage return combine with new line; escapes carriage return in
quoted strings; escape $ properly when no alphabets/numbers/\_ are followed by
it; ignore $ when it is not escaped and no variable is followed by it;
substitutes shell variables within interpolated shell commands; and returns
existing value for redefined variable.

## Acceptance criteria

- [ ] `lib/parser.ts` ports every member under its Rails-convention name, with
      the private four marked `private` and `@internal`.
- [ ] `Parser.call` is a `static call`, receipted as a JS protocol member per
      trails' `CLAUDE.md` § "A `?` or `_` in a name", rule 5.
- [ ] `LINE` matches what Onigmo matches. Checked one by one against `ruby`
      3.3.11: line anchors (`(?:^|\A)` / `(?:$|\z)` against the JS `m` flag);
      `\s` (Onigmo's ASCII set, where JS `\s` also matches U+00A0 and U+FEFF,
      so a BOM that survives the read is not leading whitespace in Ruby);
      `[\w.]+` (Unicode word characters on a UTF-8 String, where JS `\w` is
      ASCII); and the lazy separators `\s*=\s*?` and `:\s+?`.
- [ ] `QUOTED_STRING`'s `/m` is the JS `s` flag, and `maybe_quote` reads the
      first capture of that `sub`, `nil` when it did not match.
- [ ] `value.strip` is Ruby's `strip` (ruby-compat's helper where it differs
      from `trim`), per the String table in trails' `CLAUDE.md`.
- [ ] `expand_newlines`' replacement strings are ported by their effect, not
      their spelling: in the default mode `"\\\\\\n"` leaves a value that
      `unescape_characters` turns back into a literal backslash-`n`; in legacy
      mode `\n` and `\r` become the control characters. Both are pinned by the
      spec's three line-break examples.
- [ ] `existing?` exempts `DOTENV_LINEBREAK_MODE` and reads `ENV` with
      `Object.hasOwn`.
- [ ] All 58 examples are ported to `test/dotenv/parser-spec.test.ts` with their names
      unchanged, including both examples named "parses empty values", and
      `pnpm parity:test` credits them.
- [ ] The shell examples run real commands through `sh`; none is skipped on
      CI's Linux runners.

## Verification

```sh
pnpm vitest run packages/dotenv/test/dotenv/parser-spec.test.ts
pnpm parity:changed
```
