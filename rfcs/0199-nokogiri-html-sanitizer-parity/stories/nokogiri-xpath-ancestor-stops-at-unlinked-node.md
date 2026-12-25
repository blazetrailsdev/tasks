---
title: "XPath ancestor axis stops at an unlinked node"
status: done
updated: 2026-12-25
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11863
claim: "2026-12-25T20:14:43Z"
assignee: "nokogiri-create-entity-structured-error-func"
blocked-by: null
closed-reason: null
---

## Context

libxml2 answers the document as the parent of an unlinked node only when that node is the context node. `xmlXPathNextAncestor` (libxml2 2.15.1 `xpath.c`) returns `ctxt->context->doc` for a parentless context node, but NULL once it has walked up to a parentless node.

trails' `LIBXML_TREE.parent` (`packages/nokogiri/lib/xml/xpath-context.ts`) answers the document root for any parentless node, so `ancestor` and `ancestor-or-self` always end at the document. For `<r><a><b/></a><z/></r>` with `a` unlinked, `b.xpath("ancestor::node()")` is `[a]` in Ruby nokogiri and `[a, document]` in trails. `..` and `../..` agree.

## Acceptance criteria

- [ ] `ancestor::node()` and `ancestor-or-self::node()` from a descendant of an unlinked node stop at that node.
- [ ] From the unlinked node itself, `ancestor::node()` still answers the document.
- [ ] Both are asserted in a `*.trails.test.ts`.
