---
title: "Port Dotenv.save, restore and modify, with their specs"
status: in-progress
updated: 2026-12-22
rfc: "0287-dotenv-gem-port"
cluster: dotenv-core
packages: ["dotenv"]
deps: ["dotenv-load-and-overwrite"]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11716
claim: "2026-12-22T17:05:57Z"
assignee: "dotenv-parse-require-keys-instrumenter-and-unicode-specs"
blocked-by: null
closed-reason: null
---

## Context

RFC §3, open question 3. The three methods that snapshot and roll back `ENV`,
`vendor/dotenv/v3.2.0/lib/dotenv.rb`:

- `SEMAPHORE = Monitor.new`, a private constant (`:12-13`).
- `save` (`:67-71`): instruments `:save` and stores `@diff = payload[:diff] =
Dotenv::Diff.new`.
- `restore(env = @diff&.a, safe: Thread.current == Thread.main)` (`:77-92`):
  returns when `env` is nil or the diff is empty, raises `ThreadError` with a
  three-line heredoc joined by `.tr("\n", " ")` when not `safe`, and otherwise
  instruments `:restore` around `ENV.replace(env)`.
- `modify(env = {}, &block)` (`:124-132`): inside `SEMAPHORE.synchronize`,
  takes a `Diff`, calls `update(env, overwrite: true)`, calls the block, and
  restores `diff.a` with `safe: true` in an `ensure`.

Specs, `vendor/dotenv/v3.2.0/spec/dotenv_spec.rb`: `describe "restore"`
(`:351-385`: restores previously saved snapshot; raises an error in threads;
is a noop if nil state provided; is a noop if no previously saved state; can
save and restore stubbed ENV) and `describe "modify"` (`:387-399`: sets values
for the block).

ruby-compat has `Monitor` (`packages/ruby-compat/lib/monitor.ts:241`),
`Thread.main` (`packages/ruby-compat/lib/thread.ts:77`) and `Thread.current`
(`:169`).

## Acceptance criteria

- [ ] `restore`'s `safe` default is read at call time from
      `Thread.current() === Thread.main`, and an explicitly passed
      `safe: undefined` is not silently replaced where Ruby would have seen
      `nil`.
- [ ] `restore(null)` is a no-op, and so is `restore()` with no saved diff.
- [ ] The `ThreadError` message is the heredoc's text with each newline turned
      into a space, trailing space included, byte for byte against `ruby`
      3.3.11.
- [ ] `modify` runs the block inside the monitor and restores in a `finally`.
      When the block returns a promise, the restore runs after it settles and
      `modify` returns that promise; a constructor or module body creates no
      promise.
- [ ] `modify`'s keys go through `transform_keys(&:to_s)` in `update`, so
      `Dotenv.modify({ FOO: "during" }, block)` works.
- [ ] "raises an error in threads" runs `Dotenv.restore` on a ruby-compat
      `Thread` and joins it.
- [ ] "is a noop if no previously saved state" reads and clears the module's
      `@diff` mirror (`_diff`, `@internal`) as the spec reads the ivar.
- [ ] "can save and restore stubbed ENV" is ported per the answer to open
      question 3. It is not parked without an operator ruling.
- [ ] The six examples are in `test/dotenv-spec.test.ts`.

## Verification

```sh
pnpm vitest run packages/dotenv/test/dotenv-spec.test.ts
pnpm parity:promises
```
