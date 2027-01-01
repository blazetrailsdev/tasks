---
title: "Zlib raises DataError and NeedDict where MRI does, not the base Zlib::Error"
status: draft
updated: 2027-01-01
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

MRI's `raise_zlib_error` (`vendor/ruby/v3.3.11/ext/zlib/zlib.c:319-350`) picks the class from zlib's return code. The subclasses of `Zlib::Error` it raises are defined at `zlib.c:4648-4653`: `NeedDict`, `DataError`, `StreamError`, `MemError`, `BufError` and `VersionError`.

ruby-compat defines only `BufError` and the GzipFile errors. Everywhere else `packages/ruby-compat/lib/zlib.ts` raises the base class: `new ZError(...)` at `:635`, `:636`, `:640`, `:652`, `:655`, `:658`, `:667`, `:698` and `:749`. So corrupt data, which is `Zlib::DataError` in MRI ("incorrect header check"), is a bare `Zlib::Error`, and `Zlib.DataError` and `Zlib.NeedDict` do not exist.

One caller already works around it. `NET_HTTP_EXCEPTIONS` in `packages/oauth2/lib/connection.ts` (trails#12162) lists `Zlib.Error` where faraday-net_http 3.5.0 `lib/faraday/adapter/net_http.rb` lists `Zlib::GzipFile::Error`, `Zlib::DataError`, `Zlib::NeedDict` and `Zlib::BufError`.

## Acceptance criteria

- `Zlib.DataError` and `Zlib.NeedDict` are defined under `Zlib.Error`, and so is each other class above that a raise site needs.
- Each `new ZError(...)` site raises the class `raise_zlib_error` raises for the same input, with the same message. Check each one against Ruby 3.3.11, "buffer error" at `:640` included.
- `NET_HTTP_EXCEPTIONS` lists the four classes Faraday lists, and the corrupt gzip test in `packages/oauth2/test/client.trails.test.ts` still passes.
