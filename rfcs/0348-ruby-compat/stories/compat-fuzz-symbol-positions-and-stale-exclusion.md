---
title: "compat-fuzz: recognise Symbols after = and .., and drop the stale rbGetPath exclusion"
status: draft
updated: 2026-12-25
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Two small gaps in the compat-fuzz tooling, found while fixing `red-6a0c8f13` (trails#11850). Neither reds the scheduled `fuzz` job today.

1. **Symbol rewrites miss two positions.** `asStrings` (`packages/ruby-compat/fuzz/cli.ts:180`) and `emptySymbolsAsStrings` (`cli.ts:191`) find a Symbol token by the lookbehind `(?<=^|[[\s{(,>])`. MRI 3.3.11 also prints a Symbol right after `=` and `..`: `#<struct S a=:"">` (`vendor/ruby/v3.3.11/struct.c:988`), `#<O @a=:"">`, and `:""..:b` (`vendor/ruby/v3.3.11/range.c:1841` `range_inspect`). An equal value there reports `inspect`, which fails `run`, instead of `symbol`. It is a false failure and hides nothing.
2. **A stale exclusion.** `pnpm compat:fuzz coverage` exits 1 with `stale coverage-exclude.json entry: lib/file.ts#rbGetPath`. `rbGetPath` moved to `packages/ruby-compat/lib/get-path.ts`; `lib/file.ts:17` only re-exports it. The entry is `packages/ruby-compat/fuzz/coverage-exclude.json:18`. No CI job runs `coverage`, so nothing reported it.

## Acceptance criteria

- [ ] Both functions recognise a Symbol after `=` and after `..` / `...`, outside quoted strings. The right-hand end of a Range and the token before `..` are covered too.
- [ ] A Struct member and a Range end holding the empty Symbol or a colon-leading String classify as `symbol`. A Symbol whose quoting differs from MRI still classifies as `inspect`.
- [ ] The `lib/file.ts#rbGetPath` entry is deleted. `rbGetPath` is not re-excluded under its new file: a spec covers it if `coverage` lists it as uncovered and it can be fuzzed.
- [ ] `pnpm compat:fuzz coverage` and `pnpm compat:fuzz run --seed 1 --count 2000 --iterations 0` both exit 0.
