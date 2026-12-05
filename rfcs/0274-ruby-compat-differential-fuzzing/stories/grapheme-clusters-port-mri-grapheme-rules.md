---
title: "String#grapheme_clusters follows MRI's Unicode 15.0 grapheme rules, not Intl.Segmenter"
status: in-progress
updated: 2026-12-05
rfc: "0274-ruby-compat-differential-fuzzing"
cluster: divergences
packages: [ruby-compat]
deps: []
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11164
claim: "2026-12-05T18:05:50Z"
assignee: "grapheme-clusters-port-mri-grapheme-rules"
blocked-by: null
closed-reason: null
---

## Context

`graphemeClusters` (`packages/ruby-compat/lib/string/each.ts:134`) uses `Intl.Segmenter`, which applies the engine's newer
Unicode segmentation rules. MRI 3.3 applies Unicode 15.0's extended grapheme
cluster rules through Onigmo's `\X`
(`vendor/ruby/v3.3.11/enc/unicode/15.0.0/name2ctype.h`, the
`Grapheme_Cluster_Break_*` ranges). compat-fuzz with `charset: "any"` reports
about 23 of 2,000 cases differing, for example `"್᫘"`, which MRI splits
and V8 keeps together.

## Acceptance criteria

- [ ] `scripts/generate-onigmo-ctype.ts` also emits the `Grapheme_Cluster_Break` and `Extended_Pictographic` ranges.
- [ ] `grapheme_clusters` and `each_grapheme_cluster` apply the Unicode 15.0 rules from those tables.
- [ ] The `string-grapheme-clusters` spec matches 2,000/2,000 at seed 5 with the `any` charset.
- [ ] A regression test pins at least one case where `Intl.Segmenter` and MRI differ.

## Verification

```sh
pnpm compat:fuzz run string-grapheme-clusters --seed 5 --count 2000 --iterations 0
```
