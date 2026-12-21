---
title: "ruby-compat: add ScriptError and SyntaxError, and reparent NotImplementedError and LoadError"
status: in-progress
updated: 2026-12-21
rfc: "0287-dotenv-gem-port"
cluster: dotenv-ruby-compat
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11655
claim: "2026-12-21T10:20:54Z"
assignee: "ruby-compat-env-update-and-replace"
blocked-by: null
closed-reason: null
---

## Context

RFC open question 4, which must be answered before this story is claimed.
`Dotenv::FormatError < SyntaxError`
(`vendor/dotenv/v3.2.0/lib/dotenv/parser.rb:6`). In Ruby `SyntaxError` is a
`ScriptError`, which is an `Exception` and not a `StandardError`
(`vendor/ruby/v3.3.11/error.c:3331-3332`), so a bare `rescue` does not catch a
malformed `.env` line.

ruby-compat has neither class (`ls packages/ruby-compat/lib | grep -i
"syntax\|script"` is empty). Its two other `ScriptError`s extend `Exception`
directly: `NotImplementedError` (`packages/ruby-compat/lib/not-implemented-error.ts:13`;
`error.c:3346`) and `LoadError` (`packages/ruby-compat/lib/load-error.ts:13`).
JS has a native `SyntaxError`, so the ruby-compat class cannot be imported
under that name without shadowing it in the importing file.

Related, in the `ruby-compat-surfaced-deviations` RFC:
`core-exception-classes-are-registered-constants`.

## Acceptance criteria

- [ ] `ScriptError` and `SyntaxError` are added, each in its own file with its
      `error.c` citation, and registered wherever ruby-compat registers its
      core exception classes, so `rbModName` and `rbInspect` answer
      `"SyntaxError"`.
- [ ] `NotImplementedError` and `LoadError` extend `ScriptError`. Every
      existing `instanceof Exception` / `instanceof StandardError` check on
      them answers as before.
- [ ] The export does not shadow the JS global by accident: the story states
      the import spelling callers use (ruby-compat's existing convention for a
      class whose name is a JS global, e.g. how `TypeError` and `RangeError`
      are exported from `type-error.ts` and `range-error.ts`), and dotenv's
      parser story follows it.
- [ ] A ruby-compat `SyntaxError` is not an instance of `StandardError`, and
      is an instance of `ScriptError` and `Exception`.
- [ ] `pnpm parity:api:extra --package ruby-compat` shows no unreceipted name.

## Verification

```sh
pnpm vitest run packages/ruby-compat/test
pnpm parity:changed
```
