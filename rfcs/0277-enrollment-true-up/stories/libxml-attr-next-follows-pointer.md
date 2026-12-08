---
title: "libxml-ruby Attr#next follows the attribute's next pointer, as rxml_attr_next_get does"
status: in-progress
updated: 2026-12-08
rfc: "0277-enrollment-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11275
claim: "2026-12-08T18:38:08Z"
assignee: "chunky-png-dimension-and-point"
blocked-by: null
closed-reason: null
---

## Context

`LibXML::XML::Attr#next` is the C method `rxml_attr_next_get` (`vendor/libxml-ruby/5.0.5/ext/libxml/ruby_xml_attr.c:178-186`), which follows `xattr->next`. libxml2-wasm 0.7.2's `XmlAttribute` exposes no `next`, so `packages/libxml-ruby/lib/attr.ts` `get next` (trails#11254) finds itself in `this._xattr.parent.attrs` with `isSameNode` and returns the entry after it. That costs O(n) per step and allocates the parent's attribute list each time.

## Acceptance criteria

- Read the next-attribute pointer directly, either through an upstream libxml2-wasm `XmlAttribute#next` or through the package's raw `XmlNodeStruct.next` binding, as `rxml_attr_next_get` does.
- `get next` no longer scans `parent.attrs`.
- The `to_h` / `to_a` tests in `libxml-ruby.trails.test.ts` stay green.
