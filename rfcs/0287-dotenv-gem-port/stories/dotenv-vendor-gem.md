---
title: "Vendor the dotenv gem at v3.2.0"
status: in-progress
updated: 2026-12-21
rfc: "0287-dotenv-gem-port"
cluster: dotenv-foundation
packages: ["dotenv"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11646
claim: "2026-12-21T00:04:37Z"
assignee: "dotenv-vendor-gem"
blocked-by: null
closed-reason: null
---

## Context

RFC §1. Nothing of dotenv is vendored: `vendor/sources.ts` has no `dotenv`
entry and there is no `vendor/dotenv/`. `v3.2.0` is the latest release tag of
`https://github.com/bkeepers/dotenv` (checked with `git ls-remote --tags` on
2026-12-09; the tag list also holds a mistyped `v.3.1.3`, which is not it).

The repository is one gem root: `lib/dotenv.rb` beside `lib/dotenv/` (16
files), specs under `spec/` (`spec/dotenv_spec.rb` at the top, six files under
`spec/dotenv/`, fixtures under `spec/fixtures/`), and one Minitest file,
`test/autorestore_test.rb`. A `PackageEntry` (`vendor/sources.ts:22-60`) has
one `testPath`.

This story lands before `packages/dotenv` exists, so the entry cannot be
compared yet.

## Acceptance criteria

- [ ] `vendor/sources.ts` has a `dotenv` source: origin
      `https://github.com/bkeepers/dotenv.git`, `ref: "v3.2.0"`, with a comment
      citing this RFC, and one package `dotenv` with `libPath: "lib/dotenv"`,
      `libEntryFile: "lib/dotenv.rb"` and `testPath: "spec"`.
- [ ] `compareApi: false` and `compareTests: false`, each with its reason
      naming `dotenv-package-scaffold-and-parity-enrollment` as the story that
      enrolls it.
- [ ] `vendor/sources.lock.json` records the SHA the tag resolves to, and
      `vendor/sources.test.ts` passes with its expected lists updated.
- [ ] `pnpm vendor:fetch` populates `vendor/dotenv/v3.2.0/`, and the fetched
      tree holds `lib/dotenv/parser.rb` and `spec/fixtures/.env` (the fixture
      dotfiles must survive the fetch).
- [ ] The story records, in its PR body, how `test/autorestore_test.rb` will be
      reached given the single `testPath`, so `dotenv-autorestore` does not
      have to rediscover it.

## Verification

```sh
pnpm vitest run vendor/
```
