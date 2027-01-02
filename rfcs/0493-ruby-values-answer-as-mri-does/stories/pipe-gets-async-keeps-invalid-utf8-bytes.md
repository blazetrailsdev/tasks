---
title: "A line read from a pipe keeps its invalid UTF-8 bytes"
status: draft
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`PipeIO#getsAsync` decodes a line with `new TextDecoder().decode(...)` (`packages/ruby-compat/lib/io.ts:2212`), which replaces an invalid byte with U+FFFD. Writing FF 61 0A to an `IO.pipe` and calling `getsAsync` gives EF BF BD 61 0A, while `read` on the same pipe keeps FF since trails#12200. Found in review of that PR.

MRI's `rb_io_gets_m` (`vendor/ruby/v3.3.11/io.c:4363`) reads the line's bytes, and `io_enc_str` (`vendor/ruby/v3.3.11/io.c:3123`) only tags the encoding, so no byte changes.

The converged shape: `strNew(this._shift(take))`, as `ioEncStr` in the same file does.

## Acceptance criteria

- [ ] `getsAsync` on a pipe holding FF 61 0A answers a String whose `b()` is FF 61 0A, and so does the last line without a separator
- [ ] A test in `packages/ruby-compat/test/io.trails.test.ts` fails before the change
