---
title: "A write to STDOUT or STDERR keeps the String's bytes"
status: draft
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`IO#write` and `writeAsync` on a standard stream decode the bytes before they hand them on: `this.stdioFile.write(new TextDecoder().decode(buffer))` (`packages/ruby-compat/lib/io.ts:1858` and `:1878`). An invalid UTF-8 byte becomes U+FFFD. `STDOUT.write(new Uint8Array([0xff, 0x61, 0x0a]))` puts EF BF BD 61 0A on the descriptor, and Ruby's `$stdout.write("\xffa\n")` puts FF 61 0A. A file `IO` keeps the bytes since trails#12200, whose follow-up check found this one.

MRI's `io_write` (`vendor/ruby/v3.3.11/io.c:1998`) writes the String's bytes, and a standard stream is an ordinary `IO` there.

The converged shape: the standard-stream arm writes `buffer` itself, so `WriteStream#write` (`packages/ruby-compat/lib/process-adapter.ts:12-13`) takes `string | Uint8Array`, as a Node stream does, and both adapters pass it through.

## Acceptance criteria

- [ ] `write` and `writeAsync` on `STDOUT` and `STDERR` put the String's or `Uint8Array`'s bytes on the descriptor unchanged, FF 61 0A included
- [ ] The return value is still the number of bytes
- [ ] A test reads a child process's output as bytes and fails before the change
