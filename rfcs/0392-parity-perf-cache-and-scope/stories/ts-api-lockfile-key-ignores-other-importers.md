---
title: "ts-api-lockfile-key-ignores-other-importers"
status: in-progress
updated: 2026-12-25
rfc: "0392-parity-perf-cache-and-scope"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11842
claim: "2026-12-25T03:45:13Z"
assignee: "ts-api-lockfile-key-ignores-other-importers"
blocked-by: null
closed-reason: null
---

## Context

`ts-api` keys every cache entry by the whole of `pnpm-lock.yaml` (`dependencyKey`,
`packages/parity/lib/shared-cache.ts`; folded into `fingerprint` and `contentKey` by `serve` in
`packages/parity/lib/api-compare/extract-ts-api.ts`). One changed line extracts every package again,
195s to 310s on a `main` push against 5s to 13s when the cache holds.

The redis-only push trails#11821 (run 51679479021) served 0 of 115 packages in 230.9s because
trails#11819 had swapped two `link:` lines of one importer, `packages/devise-i18n`.

Of the completed `main` runs between trails#11780 and 7a13a75aef that served nothing, five had no
extractor change and no change at or below the lockfile's `packages:` section, only `importers`:
4ff3e1caf5, ab960edf93, 56bbc40179, 00dc9acf6f and 13bdaa042d (each against the commit whose cache it
restored). A new workspace package or a workspace dependency edit does this every time.

`importers` still matters to the package it describes: it decides which version, or which workspace
package, an import of that package resolves to.

## Acceptance criteria

- [ ] A lockfile change confined to the `importers` entry of one package extracts again only that package and the packages whose program reaches it.
- [ ] A changed third-party version still extracts every package that can load it.
- [ ] A test changes an importer's `link:` line, an importer's third-party version, and a `packages:` entry, and checks which entries are served.
- [ ] For each case, the served manifest equals an `API_COMPARE_FORCE=1` run of the same tree.
