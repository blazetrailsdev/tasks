---
title: "Re-measure nokogiri CPU share after HTML5 moved to libxml trees"
status: in-progress
updated: 2026-12-27
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11961
claim: "2026-12-27T21:19:14Z"
assignee: "nokogiri-gumbo-crlf-after-ampersand-in-attribute"
blocked-by: null
closed-reason: null
---

## Context

trails#11917 made HTML5 documents ordinary libxml2 trees, as `build_tree` does (`vendor/nokogiri/v1.19.7/ext/nokogiri/gumbo.c`), and deleted `packages/nokogiri/lib/xml/node/parse5.ts`. Each step on an HTML5 node now crosses into wasm, so small fragments got slower.

`scripts/bench/nokogiri-html5-fragment.mts` against main before the merge, on a shared developer machine:

- parse: about 1.3x to 2x as long
- `dup`: about 1.7x to 2.4x
- `css` / `xpath`: about 1.7x to 2.7x
- `toHtml`: about 1.9x

RFC 0404 (closed) brought `nokogiri` under its target of 4% of busy CPU: `nokogiri-cpu-share-target-on-the-bench-rig` read 3.72% to 3.83% on the bench rig on 2026-12-24. That was before trails#11917, and some of the RFC's gains were in the deleted `parse5.ts`. Nobody has read the share since the merge, so whether it is still under 4% is unknown.

## Reading, 2026-12-27

`PASS=cpu` of `scripts/bench/chat/run.sh`, three paired rounds on the bench rig,
old `ef46e123dd` (parent of `bcdabe52f8`) against main at `e13b0f1b28`. The
`nokogiri` share of busy CPU:

| Round | Before trails#11917 | main  |
| ----- | ------------------- | ----- |
| 1     | 4.36%               | 4.34% |
| 2     | 4.39%               | 4.36% |
| 3     | 4.41%               | 4.48% |

main is over 4%, and so was the commit before trails#11917: that PR did not move
the share. No single function dominates. The largest self times on main (round 2):

- `nokoXmlNodeSetWrap` (`packages/nokogiri/lib/xml/node-set.ts`), 0.29% with its
  callback. trails#11945 makes it 2.7x faster alone.
- `decorate` (`packages/nokogiri/lib/xml/document.ts`), 0.24%. Most of it is
  `Object.defineProperty`, once for each node wrapped in a Loofah document. A
  shared prototype per decorator was 1.7x faster alone and gave no clear gain in
  a replay of the chat calls, so it was not kept.
- The `Node` constructor, 0.16%, mostly the per-document node cache.
- `children`, 0.16%, and the xpath evaluator, 0.77% over all its functions.

trails#11945 also adds HTML5 line tracking, which makes parsing up to 1.2x slower.
The share with that PR (merged as `337bf210a8`) has not been read on the rig, and
the operator has not chosen another target. Start by reading main again.

## Reading of the fix, 2026-12-27

The same pass, three paired rounds, main at `1ed6a286ce` (with trails#11945)
against trails#11961 at `aef7785d99`:

| Round | main  | trails#11961 |
| ----- | ----- | ------------ |
| 1     | 4.16% | 3.98%        |
| 2     | 4.17% | 3.70%        |
| 3     | 4.14% | 3.74%        |

The mean falls from 4.16% to 3.81%, and round 1 is close to the target.

## Acceptance criteria

- [x] `PASS=cpu` of `scripts/bench/chat/run.sh` is read on the bench rig, paired, for the commit before trails#11917 (merge commit `bcdabe52f8`) and for main, and the `nokogiri` share is quoted here.
- [x] If main is over 4%, the largest costs in the profile are reduced until it is under, or the operator records another target from that figure.
- [x] Each fast path is measured alone and carries its `@perf` receipt. The libxml2 tree stays: no second node representation comes back.
