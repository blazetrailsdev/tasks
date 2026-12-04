---
title: "nokogiri: declare gumbo's svg/math namespace on the root (lookup_or_add_ns)"
status: in-progress
updated: 2026-12-04
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: 8
pr: trails#11090
claim: "2026-12-04T13:16:28Z"
assignee: "nokogiri-html5-serialize-encoding"
blocked-by: null
closed-reason: null
---

## Context

trails#10996 made `HTML5::Node#namespace` (`packages/nokogiri/lib/html5/node.ts`) answer an `svg` / `math` `Namespace` for a parsed foreign element, seated once per document and prefix in a module-level `WeakMap`. gumbo instead declares the namespace on the root: `lookup_or_add_ns` (`vendor/nokogiri/v1.19.7/ext/nokogiri/gumbo.c:253-264`) searches `root->nsDef` and, on a miss, calls `xmlNewNs(root, href, prefix)`, so the declaration is one `xmlNs` owned by the root element and visible through `namespace_definitions`, `namespaces` and `collect_namespaces`.

In trails the root's `namespaceDefinitions` / `namespaceScopes` do not include it, and the `Namespace` has no owner node. A fragment has no document root; gumbo passes the fragment's first element context there (`gumbo.c` `build_tree` callers).

## Acceptance criteria

- [ ] A parsed HTML5 document containing `<svg>` or `<math>` lists the `svg` / `math` declaration in the root element's `namespaceDefinitions`, and a foreign node's `namespace` is that same object.
- [ ] The module-level `foreignNamespaces` `WeakMap` in `html5/node.ts` is gone; the declaration lives where `lookup_or_add_ns` puts it.
- [ ] `document.collectNamespaces()` and `root.namespaces` answer as nokogiri does for such a document (check against ruby + nokogiri 1.19.7).
