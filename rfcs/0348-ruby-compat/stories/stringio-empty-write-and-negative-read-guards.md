---
title: "StringIO#write and #read port strio_write's empty guard and strio_read's negative-length raise"
status: draft
updated: 2026-12-24
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Two guards of MRI's StringIO are missing from `packages/ruby-compat/lib/string-io.ts`. Both were run on ruby 3.3.11 and on trails after trails#11817.

- `strio_write` returns 0 for an empty String before it touches the buffer or the position: `if (len == 0) return 0;` (`vendor/ruby/v3.3.11/ext/stringio/stringio.c:1452`, ahead of the `FMODE_APPEND` seek). trails' `write` has no such guard. With `abc` read to the end, then `truncate(0)` and `write("")`, Ruby's `string` is `""` and trails' is three NUL bytes. In append mode an empty write also moves trails' position to the end, which by that guard MRI does not do.
- `strio_read` raises `ArgumentError`, `"negative length -1 given"`, for a negative length (`rb_raise(rb_eArgError, "negative length %ld given", len)`, `stringio.c:1558`). trails' `read(-1)` on `abc` answers the bytes `ab` and moves the position to 2.

## Acceptance criteria

- `StringIO#write` returns 0 for an empty argument before the append seek and before any buffer growth, in `strio_write`'s order.
- `StringIO#read` raises `ArgumentError` with MRI's message for a negative length, before the EOF check, as `strio_read` orders it.
- Tests in `packages/ruby-compat/test/string-io.trails.test.ts` cover an empty write past the end, an empty write in append mode and a negative `read` length, and each fails on the current code.
