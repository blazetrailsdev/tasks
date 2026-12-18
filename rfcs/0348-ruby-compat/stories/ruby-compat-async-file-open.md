---
title: "ruby-compat: IO.binreadAsync reads only the bytes asked for"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: new feature"
---

## Context

ruby-compat's `File` handles read and write through the fs adapter's sync
`readSync` / `writeSync` (`packages/ruby-compat/lib/io.ts`, `IO.copyStream`),
and the async adapter (`packages/ruby-compat/lib/fs-adapter.ts`) has only
whole-file `readFile` / `writeFile`. So `ActiveStorage::Service::DiskService`
(`packages/activestorage/lib/service/disk-service.ts`) cannot write Rails'
`File.open(path, "rb") { |f| f.seek range.begin; f.read range.size }`
(`vendor/rails/v8.0.2/activestorage/lib/active_storage/service/disk_service.rb:42-51`),
`stream`'s `file.read(5.megabytes)` loop (`:145-153`) or `compose`'s
`File.open(..., "w")` + `IO.copy_stream` (`:105-113`) over async I/O; it uses
`IO.binreadAsync(name, length, offset)`, which reads the whole file, and
carries `@missingRailsCall open|seek|copy_stream — CONVERGEABLE` receipts.

## Converged so far

Checked against trails `5cb66df290` on 2026-12-14.

- The fs adapter has async handles, `File.openAsync` has its block form, and `DiskService#downloadChunk`, `#stream` and `#compose` use it with no receipt left.
- `IO.binreadAsync(name, length, offset)` still reads the whole file and slices it (`packages/ruby-compat/lib/io.ts:959`).

## Acceptance criteria

- [ ] `IO.binreadAsync` reads only `length` bytes from `offset`, through the async file handle, with its existing nil-at-EOF answer unchanged.
