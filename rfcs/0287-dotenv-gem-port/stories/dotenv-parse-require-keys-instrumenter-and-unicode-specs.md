---
title: "Port Dotenv.require_keys and the instrumenter, require keys, parse and Unicode specs"
status: in-progress
updated: 2026-12-22
rfc: "0287-dotenv-gem-port"
cluster: dotenv-core
packages: ["dotenv"]
deps: ["dotenv-load-and-overwrite"]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11716
claim: "2026-12-22T17:05:57Z"
assignee: "dotenv-parse-require-keys-instrumenter-and-unicode-specs"
blocked-by: null
closed-reason: null
---

## Context

The rest of `vendor/dotenv/v3.2.0/spec/dotenv_spec.rb` that needs no new
module state, and the one method it covers that
`dotenv-load-and-overwrite` leaves out.

- `require_keys(*keys)` (`vendor/dotenv/v3.2.0/lib/dotenv.rb:134-138`):
  `keys.flatten - ::ENV.keys`, raising `MissingKeys` when any remain.
- `describe "with an instrumenter"` (`dotenv_spec.rb:231-251`): instruments if
  the file exists; does not instrument if file does not exist.
- `describe "require keys"` (`:253-271`): raises exception with not defined
  mandatory ENV keys; raises exception when missing multiple mandator keys.
- `describe "parse"` (`:273-336`): defaults to .env; expands the path; does not
  modify ENV; returns hash of parsed key/value pairs; initializes the
  Environment with overwrite: false; fails silently.
- `describe "Unicode"` (`:338-349`): loads a file with a Unicode BOM; fixture
  file has UTF-8 BOM.

## Acceptance criteria

- [ ] `requireKeys` flattens nested arrays and raises `MissingKeys` with the
      message `missing-keys.ts` builds.
- [ ] The instrumenter examples use a double with an `instrument` method, as
      the spec does, and assert on the event name `"load.dotenv"` and the
      `env:` payload.
- [ ] "fixture file has UTF-8 BOM" reads `test/fixtures/bom.env` as bytes and
      finds `EF BB BF`; it fails if the fixture was copied without its BOM.
- [ ] All 12 examples are ported to `test/dotenv-spec.test.ts` with their names
      unchanged ("mandator" included).

## Verification

```sh
pnpm vitest run packages/dotenv/test/dotenv-spec.test.ts
pnpm parity:changed
```
