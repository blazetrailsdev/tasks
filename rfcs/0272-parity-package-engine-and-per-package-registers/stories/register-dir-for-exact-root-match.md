---
title: "registerDirFor matches a register dir by exact root-joined path, not suffix"
status: in-progress
updated: 2026-12-05
rfc: "0272-parity-package-engine-and-per-package-registers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11156
claim: "2026-12-05T14:24:46Z"
assignee: "parity-api-fetch-and-manifests-read-the-loaded-config"
blocked-by: null
closed-reason: null
---

## Context

trails#11147 routed split-register shards through `registerDirFor`
(`packages/parity/lib/api-compare/baseline-json.ts`). It still finds a shard's
directory by suffix: `path.dirname(d).endsWith(path.sep + home)`, where
`home` is `packageRegisterDir(pkg)` from `packages/parity/lib/config.ts`. An
ambiguous match now throws, but it is not an exact match. A one-segment
`registerDir` such as `"parity"` matches every `packages/<x>/parity`, so the
call throws where it should pick `<root>/parity`. The `rubyNamespaces` arm of
`registerDirOfKey` also has no test, because no package in `parity.config.ts`
sets a namespace that differs from its `name`.

## Acceptance criteria

- `registerDirFor`, `listRegisterFiles`, `writeSplitBaseline` and `writeMarks`
  take the root, and match `path.dirname(d) === path.join(root, home)` exactly.
- A test, with a mocked parity config, routes a shard whose key is a
  `rubyNamespaces` entry that differs from the package `name`.
- A test shows that a one-segment `registerDir` routes correctly.
