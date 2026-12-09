---
title: "ruby-compat: a synchronous Kernel#` for callers that cannot await"
status: draft
updated: 2026-12-09
rfc: "0000-dotenv-gem-port"
cluster: dotenv-ruby-compat
packages: ["ruby-compat", "rake"]
deps: []
deps-rfc: []
est-loc: 180
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §3 and open question 1, which must be answered before this story is
claimed. Ruby's backtick blocks. ruby-compat's `rbFBackquote`
(`packages/ruby-compat/lib/kernel-system.ts:101-114`, MRI `rb_f_backquote`,
`vendor/ruby/v3.3.11/io.c:10585`) is async, over `adapter.capture3`.
`Dotenv::Substitutions::Command`
(`vendor/dotenv/v3.2.0/lib/dotenv/substitutions/command.rb:34`) runs
`` `#{Variable.call(command, env)}`.chomp `` inside `Parser#call`, which the
railtie reaches from `before_configuration`, and that hook is not awaited
(`packages/trailties/lib/application.ts:133`).

`ChildProcessAdapter#spawnSync`
(`packages/ruby-compat/lib/child-process-adapter.ts:54`, Node arm `:308`)
already exists, and rake calls it directly for its two backticks
(`packages/rake/lib/application.ts:411`, `:419`).

## Acceptance criteria

- [ ] A synchronous backtick is added beside `rbFBackquote` under the name the
      operator settles in open question 1. It shares `rbExecargNew` with the
      async form, so a command line with no shell metacharacter is exec'd
      directly and any other goes through `/bin/sh -c`.
- [ ] It returns the child's standard output, sets `$?`
      (`rbLastStatusSet`), lets the child's stderr reach `$stderr`, and raises
      `Errno::ENOENT` for a missing command, as the async form does
      (`kernel-system.ts:106-113`).
- [ ] It raises `NotImplementedError` on a host whose adapter has no
      `spawnSync`.
- [ ] rake's two call sites converge onto it, or a story is filed for them if
      the diff does not fit.
- [ ] Tests cover output, exit status, a missing command and a command with
      shell metacharacters.

## Verification

```sh
pnpm vitest run packages/ruby-compat/test/kernel-system
```
