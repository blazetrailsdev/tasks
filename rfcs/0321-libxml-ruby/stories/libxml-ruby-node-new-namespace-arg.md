---
title: "libxml-ruby-node-new-namespace-arg"
status: draft
updated: 2026-12-20
rfc: "0321-libxml-ruby"
cluster: null
packages: []
deps:
  - libxml-ruby-attr-ns-and-namespaces
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`XML::Node.new(name, content = nil, namespace = nil)` (vendor/libxml-ruby/6.0.0/ext/libxml/ruby_xml_node.c:312-327) passes `namespace` to `xmlNewNode(xns, name)`. packages/libxml-ruby/lib/node.ts `Node.new` drops the third parameter, receipted `@missingRailsArgs new — CONVERGEABLE libxml-ruby-node-new-namespace-arg`, because `XML::Namespace` is unported (deps: libxml-ruby-attr-ns-and-namespaces).

## Acceptance criteria

- [ ] `Node.new` takes `namespace = null` and creates the node in that namespace.
- [ ] Add a test in packages/libxml-ruby/test/libxml-ruby.trails.test.ts, and remove the receipt.
