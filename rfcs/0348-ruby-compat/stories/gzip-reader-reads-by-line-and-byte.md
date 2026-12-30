---
title: "Zlib::GzipReader reads by line, character and byte"
status: draft
updated: 2026-12-30
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 220
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Zlib::GzipReader` in `packages/ruby-compat/lib/zlib.ts` can only `read`. MRI's also has the reading methods of an
IO (`vendor/ruby/v3.3.11/ext/zlib/zlib.c:4883-4899`), among them `gets`, `readline`, `each` / `each_line`,
`readlines`, `each_byte`, `getc`, `readpartial`, `rewind`, and `eof?` (:4860) and `lineno` (:4851). Reading a
gzipped CSV or log by line is the usual use. `packages/app-parity/lib/gem-not-needed.json` tells the owner of an app that this is missing. Found while writing that row in trails#12080.

## Acceptance criteria

- [ ] The methods registered at `zlib.c:4851-4899` are ported, with their errors (`EOFError` from `readline`).
- [ ] The `zlib` row of `gem-not-needed.json` no longer says that only `read` exists.
