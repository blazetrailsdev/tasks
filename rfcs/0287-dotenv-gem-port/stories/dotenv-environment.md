---
title: "Port Dotenv::Environment and environment_spec.rb"
status: in-progress
updated: 2026-12-21
rfc: "0287-dotenv-gem-port"
cluster: dotenv-core
packages: ["dotenv"]
deps: ["dotenv-parser-and-parser-spec"]
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11674
claim: "2026-12-21T16:20:25Z"
assignee: "dotenv-diff-spec-description-less-expect-examples"
blocked-by: null
closed-reason: null
---

## Context

`vendor/dotenv/v3.2.0/lib/dotenv/environment.rb:1-25` and
`vendor/dotenv/v3.2.0/spec/dotenv/environment_spec.rb:1-28` (2 examples:
"reads the file", "fails if file does not exist").

`Environment < Hash` carries two attributes beside its pairs, `filename` and
`overwrite` (`:4`). `initialize(filename, overwrite: false)` (`:10-15`) calls
`super()`, sets both, and calls `load`; `load` (`:17-19`) is
`update Parser.call(read, overwrite: overwrite)`; `read` (`:21-23`) is
`File.open(@filename, "rb:bom|utf-8", &:read)`.

It is a Hash that also has attributes, and a `.env` file may define a key
named `filename` or `overwrite`, so it cannot be a plain object.

## Acceptance criteria

- [ ] `lib/environment.ts` is `class Environment extends Hash` over
      ruby-compat's `Hash`, with `filename` and `overwrite` readers that a
      loaded key of the same name does not shadow.
- [ ] The constructor does its read synchronously and stays a public
      constructor; nothing in it creates a promise.
- [ ] `read` strips a leading UTF-8 BOM, as the `bom|utf-8` mode does, and
      leaves a file without one unchanged.
- [ ] A missing file raises `Errno::ENOENT` and a directory raises
      `Errno::EISDIR`, the two classes `Dotenv.parse` rescues
      (`vendor/dotenv/v3.2.0/lib/dotenv.rb:58`).
- [ ] Both examples are ported to `test/dotenv/environment-spec.test.ts`.

## Verification

```sh
pnpm vitest run packages/dotenv/test/dotenv/environment-spec.test.ts
```
