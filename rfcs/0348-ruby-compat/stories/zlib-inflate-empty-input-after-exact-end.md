---
title: "zlib-inflate-empty-input-after-exact-end"
status: draft
updated: 2026-12-19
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

`rb_inflate_inflate` (`vendor/ruby/v3.3.11/ext/zlib/zlib.c:2176-2189`) checks `ZSTREAM_IS_FINISHED` before inflating. A stream that ended exactly at the end of its input is finished in MRI, so `z << deflated; z.inflate("")` returns `""` and `finish` gives `"hello world"`.

In trails (`packages/ruby-compat/lib/zlib.ts`, `Inflate#inflate`), Node's binding reports `Z_STREAM_END` only through unconsumed input. With an empty `src` nothing is left over, so `z.isFinished()` stays false, the call takes the unfinished arm, and it detaches the `<<` output: trails returns `"hello world"`, and `finish` then gives `""`.

## Acceptance criteria

- [ ] `z << deflated; z.inflate("")` returns `""` and `finish` returns `"hello world"`, as in MRI.
- [ ] Converged shape: `Inflate#inflate` takes the `ZSTREAM_IS_FINISHED` arm whenever MRI would, without a `Z_FINISH` probe that destroys an unfinished stream.
- [ ] A trails test covers the case.
