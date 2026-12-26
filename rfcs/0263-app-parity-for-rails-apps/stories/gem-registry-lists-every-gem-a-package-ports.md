---
title: "The gem registry lists every gem a package ports, such as kaminari"
status: closed
updated: 2026-12-26
rfc: "0263-app-parity-for-rails-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "FALSIFIED: trails#11886 landed the fix. It sets gem: kaminari on the source in vendor/sources.ts, so a Gemfile naming kaminari classifies as ported, and kaminari-core, kaminari-actionview and kaminari-activerecord as not-needed (only covered gems require them). No blocker is reported."
---

## Context

The `deps` surface of `@blazetrails/app-parity` reports a gem as a blocker
although trails ports it, when one mirrored source holds several gems that one
package ports.

`scripts/gem-registry.mjs:9` (`gemOf`) reads one gem name per entry of a source's
`packages`, from its `gem` or the first segment of its `libPath`, and ignores
`extraLibPaths`. For kaminari (`vendor/sources.ts:1739`) the `libPath` is
`kaminari-core/lib/kaminari`, so `packages/app-parity/lib/gem-registry.json:63`
has a `kaminari-core` row and nothing else.

An app's `Gemfile` names `kaminari`, whose gemspec
(`vendor/kaminari/v1.3.3/kaminari.gemspec:28-30`) depends on `kaminari-core`,
`kaminari-actionview` and `kaminari-activerecord`. `packages/kaminari/README.md:5`
says `@blazetrails/kaminari` ports all three in one package, but `kaminari` comes
out as an `unported` direct dependency, which is a blocker, and
`kaminari-actionview` and `kaminari-activerecord` as `unported` too.

Found in the review of trails#11882, which only added the stale `kaminari-core`
row that main was missing.

## Acceptance criteria

- `vendor/sources.ts` can name every gem that one package entry ports, and
  `gemRegistry()` writes a row for each.
- `kaminari`, `kaminari-core`, `kaminari-actionview` and `kaminari-activerecord`
  are all `ported` by `@blazetrails/kaminari` at 1.3.3.
- Every other source whose one package entry ports several gems is checked, and
  gets its missing rows.
- A test in `packages/app-parity/test/deps.test.ts` classifies a lockfile with
  `kaminari` as a direct dependency and finds no blocker; it fails before the fix.
- `node scripts/gem-registry.mjs --check` passes.
