---
title: "Port reparent_node_with's text-node copy arm and type guards"
status: in-progress
updated: 2026-12-22
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11723
claim: "2026-12-22T20:11:39Z"
assignee: "nokogiri-reparent-copies-text-nodes"
blocked-by: null
closed-reason: null
---

## Context

`reparent_node_with` (`vendor/nokogiri/v1.19.7/ext/nokogiri/xml_node.c:214-411`) pins a text reparentee and adds an `xmlDocCopyNode` copy in its place, even within one document, because `xmlAddChild`, `xmlAddNextSibling` and `xmlAddPrevSibling` free a text node that they merge into an adjacent one. It also refuses a parent/child type pair that libxml2 does not allow ("cannot reparent %s there").

trails' `addChildNode`, `addNextSiblingNode` and `addPreviousSiblingNode` (`packages/nokogiri/lib/xml/node.ts`) pass the original node. After `t.unlink(); root.addChild(t)` where the last child of `root` is a text node, libxml2 frees `t`: the wrapper answers from freed memory, and the pointer is still in `unlinkedNodes`, so `Document#dispose` visits it again. Checked on trails#11702: the wrapper still answered its old content `"d"` although the tree holds the merged `"ad"`.

`nokogiri-reparent-copies-across-documents` covers the other half of the same C branch, the cross-document copy. The text arm is written, with a regression test, on the local branch `nokogiri-xml-node-parse-in-context-wip` (`c06435019f`, `reparentNodeWith`).

## Acceptance criteria

- [ ] The three methods share `reparentNodeWith`, which pins a text reparentee and adds an `xmlDocCopyNode` copy.
- [ ] The wrapper ends on the reparented (possibly merged) node, as in C.
- [ ] The parent/child type guards raise the C's errors with its messages.
- [ ] A regression test re-adds an unlinked text node beside another text node, reads the wrapper, and disposes the document.
