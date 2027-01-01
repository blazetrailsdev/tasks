---
title: "zlib-inflate-append-and-raising-finish"
status: closed
updated: 2027-01-01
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
closed-reason: "Done: Inflate#append buffers, #finish raises Zlib::BufError on a truncated stream (pinned in zlib.trails.test.ts), and ChunkyPNG's combineChunks is Ruby's four lines over them. The truncated case is tested on Inflate, not through combineChunks. Checked on trails 00ffb1e3a4, 2027-01-01."
---

## Context

`Zlib::Inflate#<<` and `#finish` (`vendor/ruby/v3.3.11/ext/zlib/zlib.c` `rb_inflate_addstr`, `rb_zstream_finish`) buffer the output and raise `Zlib::BufError` when the stream is truncated. ruby-compat's `Inflate` (`packages/ruby-compat/lib/zlib.ts`) has no `<<`, and its `finish` always returns an empty array. Because of that, `ChunkyPNG::Chunk::ImageData.combine_chunks` (`vendor/chunky_png/v1.4.0/lib/chunky_png/chunk.rb:272-278`) concatenates the output by hand in `packages/chunky-png/lib/chunk.ts`, and it accepts truncated data without raising.

## Acceptance criteria

- [ ] `Inflate` has an `append` (`<<`) that buffers the output, and a `finish` that returns the buffered output and raises `Zlib::BufError` on an incomplete stream.
- [ ] `ImageData.combineChunks` is Ruby's four lines, with a test that a truncated stream raises.
