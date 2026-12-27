---
title: "Re-measure nokogiri CPU share after HTML5 moved to libxml trees"
status: ready
updated: 2026-12-27
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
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

## Acceptance criteria

- [ ] `PASS=cpu` of `scripts/bench/chat/run.sh` is read on the bench rig, paired, for the commit before trails#11917 (merge commit `bcdabe52f8`) and for main, and the `nokogiri` share is quoted here.
- [ ] If main is over 4%, the largest costs in the profile are reduced until it is under, or the operator records another target from that figure.
- [ ] Each fast path is measured alone and carries its `@perf` receipt. The libxml2 tree stays: no second node representation comes back.
