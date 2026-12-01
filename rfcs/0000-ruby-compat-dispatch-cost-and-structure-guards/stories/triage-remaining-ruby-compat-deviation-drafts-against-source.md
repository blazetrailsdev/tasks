---
title: "Check the ruby-compat deviation drafts that were judged by title only against the source"
status: draft
updated: 2026-12-01
rfc: "0000-ruby-compat-dispatch-cost-and-structure-guards"
cluster: backlog
packages: [ruby-compat]
deps: []
deps-rfc: []
est-loc: 0
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The 2026-12-01 ruby-compat audit (trailmap `ruby-compat-structure-cycles-perf-20261201T183959Z`) read the title of every open story in the ruby-compat deviations RFC, but read the body and probed the source for about 80 of 330. Of those it found 3 converged, 12 half-converged and 2 duplicates. The other 250 or so are unverified.

Known leads from that pass:

- Likely converged, code arm present, no test run: `rb-f-send-string-receiver-reads-js-length-not-rb-str-length`, `rbfsend-raises-for-undef-method-shadow`, `rb-obj-is-kind-of-misses-module-extend-object`, `rb-inspect-renders-the-binary-string-seat-as-comma-joined-bytes`, `rb-obj-as-string-regexp-renders-onig-flags`.
- Export exists, consumer not checked: `ruby-compat-timeout-timeout`, `pathname-exist-predicate-for-config-paths`, `ruby-compat-hash-has-no-include-predicate`.
- `ruby-compat-kernel-at-exit` is blocked although `atExit` exists (`packages/ruby-compat/lib/process-adapter.ts:444`).
- Conflicts with a ruling: `strip-ports-spelled-trim-converge-onto-ruby-compat-strip` (the native-first table makes `trim` the required form); `rb-obj-class-answers-string-for-symbol` (README § "Core classes are class objects; `Symbol` is seated but classifies nothing").
- Overlap by title: `cmp-does-not-dispatch-compare-spelled-spaceship` / `time-comparable-spelling-compare-vs-compareto`; `location-to-s-is-mri-location-format` / `location-to-s-renders-ruby-frame-format` / `rb-f-caller-answers-mri-location-string`; `pp-object-arm-for-kernel-pretty-print` / `pp-object-mixin-pretty-print-ports-pp-object`; `hand-rolled-class-name-helpers-onto-rb-obj-classname` / `unify-ruby-class-name-message-helpers`; `thread-kill-runs-pending-ensure` / `thread-kill-unwinds-awaiting-body`.
- Seven open stories name `rbFPublicSend`, which no longer exists.
- 36 open stories name only packages with no deviations bucket (activesupport, date, nokogiri, vite-assets and others), and the activemodel bucket is closed, so `model-is-an-includable-concern` could not be rehomed.

## Acceptance criteria

- [ ] Every open story in the ruby-compat deviations RFC has one verdict, recorded in the PR body or its close reason: converged (closed, citing the trails `file:line`), half-converged (a "Converged so far" section and a trimmed criteria list, as the twelve rewritten on 2026-12-01 have), duplicate (closed against the story that keeps the criterion), conflicts with a ruling (closed `FALSIFIED:` or sent to the operator), or valid.
- [ ] No story is closed on its title: each close cites a probe of the current source.
- [ ] State changes go through `tasks` verbs; prose changes are markdown commits.
- [ ] The operator is asked what moves a bucket story from `draft` to `ready`: 311 of the 330 are `draft` and one is in `tasks ready`.

## Notes

Batches of 50 by slug order are a workable size. No trails code changes.
