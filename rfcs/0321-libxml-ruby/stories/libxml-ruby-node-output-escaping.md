---
title: "libxml-ruby-node-output-escaping"
status: draft
updated: 2026-12-20
rfc: "0321-libxml-ruby"
cluster: null
packages: []
deps: []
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

`Node#output_escaping=` / `#output_escaping?` (vendor/libxml-ruby/6.0.0/ext/libxml/ruby_xml_node.c, `rxml_node_output_escaping_set` / `_q`) swap a text node's `name` to libxml2's `xmlStringTextNoenc`. libxml2-wasm 0.7.2 exports neither that symbol nor a setter for `node->name` (libxml2-wasm/lib/libxml2raw.d.mts), so the methods are unported. test_node.rb:139-196 ("output escaping", "output escaping sanity") is skipped in packages/libxml-ruby/test/test-node.test.ts with `BLOCKED: libxml-ruby-node-output-escaping`.

## Acceptance criteria

- [ ] Port `Node#outputEscaping` / `setOutputEscaping` / `isOutputEscaping` per ruby_xml_node.c, binding the `xmlStringTextNoenc` address (or an equivalent export).
- [ ] Unskip both tests and make them pass.
