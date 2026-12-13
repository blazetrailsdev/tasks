---
title: "Reload only the constants whose modules Vite invalidated"
status: blocked
updated: 2026-12-13
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: reload
packages: ["trailties", "zeitwerk", "activerecord", "actionpack"]
deps: ["vite-hot-update-drives-the-reloader"]
deps-rfc: []
est-loc: 500
priority: null
pr: null
claim: "2026-12-13T03:02:39Z"
assignee: "trails-esbuild-preset-is-deleted-for-the-vite-targets"
blocked-by: "Waiting on the operator's ruling on RFC 0286 open question 3 (reload scope); the README records none"
closed-reason: null
---

## Context

Not to be started before RFC open question 3 is ruled on. If it is ruled
"whole-loader", close this story with `FALSIFIED:`.

Zeitwerk's `unload` walks all of `to_unload`
(`vendor/zeitwerk/v2.7.3/lib/zeitwerk/loader.rb:154-231`). RFC 0213 § "Reload"
kept that, because an unchanged `Post` holds the old `ApplicationRecord` in
its prototype chain and the old `Comment` wherever it resolved one by name.

Vite answers the first half: a changed module's static importers are
invalidated with it. It knows nothing of the second half, a class reached by
string: a reflection's memoized `klass`, `compute_type`'s
`_typeCandidatesCache` (`packages/activerecord/lib/inheritance.ts:42-53`),
`DescendantsTracker`, the route set's controller lookup, `_helpers`.

## Acceptance criteria

- [ ] An inventory of every place an unreloaded class or framework object can
      hold a reloaded class by reference, each with its Rails `file:line`,
      reviewed before code is written. If it cannot be shown complete, stop
      and report.
- [ ] The reloaded set is the invalidated modules' constants, plus every
      constant that named one of them through a lookup since boot.
- [ ] `on_unload` and `on_load` fire for that set only. The loader's
      `to_unload`, `autoloads` and `Registry` are consistent afterwards: a
      later whole reload behaves as if none had been partial.
- [ ] A test edits `comment.ts` and shows `Post`'s reflection resolves the new
      `Comment`, with `Post` itself not re-evaluated.
- [ ] The arm is a documented deviation from `Zeitwerk::Loader#unload`, with a
      receipt and a root `CLAUDE.md` section, since Rails has no partial
      reload.
