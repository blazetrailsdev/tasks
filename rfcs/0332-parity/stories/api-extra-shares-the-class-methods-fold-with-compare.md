---
title: "api:extra folds ClassMethods through compare.ts's own fold"
status: draft
updated: 2026-12-31
rfc: "0332-parity"
cluster: null
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`foldClassMethodsModules` (`packages/parity/lib/api-compare/extra-surface.ts:1589`) is a hand-kept copy of the `X::ClassMethods` fold in `collectRubyEntities` (`packages/parity/lib/api-compare/compare.ts:4263`), and its JSDoc says so. Since trails#12121 `buildPackageReport` runs both over one package: `indexRubyFiles` calls the copy, and the call to `collectRubyEntities` repeats the fold.

The two lists of Ruby entities have drifted. `indexRubyFiles` keeps folded modules, as `nameOnly` when homed in the file and unmarked when only reopened there, and keeps the empty modules `collectRubyEntities` drops. Two review findings on trails#12121 came from that difference.

The comment at `extra-surface.ts:2592-2598` is also stale. It says `compare.ts` drops a class nested in a same-file parent, citing `compare.ts:1321-1339`. The JSDoc of `collectRubyEntities` says nested classes are included, and why they used to be skipped.

Converged shape: one exported function does the fold and returns the folded FQNs, and both `collectRubyEntities` and `indexRubyFiles` call it. `indexRubyFiles` keeps `nameOnly`, since a folded module's own constant is still allowed.

This is comparison tooling, so no Rails file is mirrored.

## Acceptance criteria

- [ ] The fold is written once, and both callers use it.
- [ ] The comment on nested classes says what `collectRubyEntities` does.
- [ ] The full `parity:api:extra` listing and every `parity:api` result line are unchanged for every trails package.
