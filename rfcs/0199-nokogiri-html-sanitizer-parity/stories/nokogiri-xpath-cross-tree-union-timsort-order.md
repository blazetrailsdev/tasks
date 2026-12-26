---
title: "nokogiri-xpath-cross-tree-union-timsort-order"
status: in-progress
updated: 2026-12-26
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11876
claim: "2026-12-26T02:15:03Z"
assignee: "nokogiri-gumbo-builds-libxml-tree"
blocked-by: null
closed-reason: null
---

## Context

libxml2 sorts a node set with a timsort whose comparator answers `-2` for two nodes with no common root (`xmlXPathCmpNodesExt`, libxml2 2.15.1 `xpath.c`, the "Distinct document" arm; `wrap_cmp`, `xpath.c:603-615`). `-2` is negative, so binary insertion (`timsort.h`, `BINARY_INSERTION_FIND`) puts an incomparable pivot to the left, while run counting (`COUNT_RUN`) leaves an already ordered run alone.

`Evaluator#sorted` (`packages/nokogiri/lib/xml/xpath/evaluator.ts`) uses `Array#sort`, with `0` for nodes of different trees (a document and a detached `DocumentFragment`). Both keep insertion order when nothing in the set is out of order. They differ when a union mixes two trees and one operand is out of document order. On `<root k="1"><z/>t<z k="2">u<q/></z></root>` with the fragment `<b/>x<a k="3"><b>y</b><c/></a>`, from the fragment:

- `/* | ./a/preceding::node()`: Ruby nokogiri answers `b, root, text`; trails answers `root, b, text`.
- `//@k | . | /root/z`: Ruby answers `@k, @k, #document-fragment, z, z`; trails answers `@k, z, z, @k, #document-fragment`.

A comparison of 384 expressions from 3 context nodes gave 50 differences in 1,152; the ones inspected were all of this kind.

## Acceptance criteria

- [ ] `Evaluator#sorted` orders a set that spans two trees as libxml2's `timsort.h` does.
- [ ] A set within one tree keeps the native sort (`@perf`).
- [ ] The two expressions above are asserted in `document-fragment.trails.test.ts`.
