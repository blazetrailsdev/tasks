---
title: "file-open-and-read-errors-carry-node-message-text"
status: draft
updated: 2026-12-21
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

A failed open or read in ruby-compat raises the host fs layer's own error. Its
class answers `rescue Errno::ENOENT` / `Errno::EISDIR` through
`Symbol.hasInstance` (`packages/ruby-compat/lib/errno.ts:175-230`), but its
message is Node's: `File.open("/nope")` raises
`ENOENT: no such file or directory, open '/nope'`, where MRI raises
`No such file or directory @ rb_sysopen - /nope`. MRI builds the text in
`syserr_initialize` (`vendor/ruby/v3.3.11/error.c:2790-2800`), as
`strerror @ func - mesg`, from `rb_sys_fail_path` / `rb_syserr_fail_path`.

The dotenv `load` port needed two of these sites for
`vendor/dotenv/v3.2.0/spec/dotenv_spec.rb:135` ("raises error with ignore:
false" matches `/Is a directory/`), and converged only those:
`IO#readAll` (`io_fread`, `vendor/ruby/v3.3.11/io.c:3089`) and `IO#getbyte`
(`io_fillbuf`, `io.c:2594-2625`) in `packages/ruby-compat/lib/io.ts`, through
`Errno::EISDIR`'s new `func` argument.

Still carrying Node's text: `File.open` and its async twin, and the other
`readSync` sites in `io.ts` (`read(length)`, `pread`, `eof?`, `copyStream`),
`IO.binread`.

## Acceptance criteria

- [ ] `Errno::ENOENT` and the other `Errno` classes a file open can raise take
      `func` as `Errno::EISDIR` does.
- [ ] `File.open` of a missing file raises
      `No such file or directory @ rb_sysopen - <path>`, checked against `ruby`
      3.3.11.
- [ ] The remaining `readSync` sites in `packages/ruby-compat/lib/io.ts` raise
      MRI's text for a directory, each naming the C function MRI names.
- [ ] No caller in the repo matches on Node's text for these errors.
