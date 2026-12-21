---
title: "stdin-is-tty-reads-descriptor-zero"
status: in-progress
updated: 2026-12-21
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11679
claim: "2026-12-21T16:26:08Z"
assignee: "generated-engine-scaffold-typechecks"
blocked-by: null
closed-reason: null
---

## Context

`STDIN.isTty()` always answers `false`: `prepStdio(null, 0, "r", IO, "<STDIN>")`
(`packages/ruby-compat/lib/io.ts:1993`) seats no `stdioFile`, and `IO#isTty`
(`io.ts:1343`) reads only `this.stdioFile?.isTTY`. Ruby's `IO#tty?` is `isatty(fd)`
(`vendor/ruby/v3.3.11/io.c`, `rb_io_isatty`). So `TSREPL`'s init
(`packages/ruby-compat/lib/repl-adapter.ts:634`, `conf.PROMPT_MODE = STDIN.isTty() ? "DEFAULT" : "NULL"`)
picks `NULL` even under a real PTY (`script -qec "bin/trails console" /dev/null`), and
`bin/trails console` prints no prompt.

This parks `packages/trailties/test/engine/commands.test.ts`'s "console command work inside
engine" (`vendor/rails/v8.1.4.1/railties/test/engine/commands_test.rb:36-43`), which spawns the
console under a PTY and waits for `>`.

## Acceptance criteria

- `STDIN.isTty()` answers whether descriptor 0 is a terminal.
- `bin/trails console` run under a PTY prints its prompt.
- "console command work inside engine" runs un-skipped (spawning through a PTY, e.g. `script`), and passes.
