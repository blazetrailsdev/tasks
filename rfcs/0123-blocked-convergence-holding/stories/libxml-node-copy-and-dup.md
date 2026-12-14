---
title: "libxml-node-copy-and-dup"
status: blocked
updated: 2026-12-08
rfc: "0123-blocked-convergence-holding"
cluster: null
packages:
  - "libxml-ruby"
deps:
  - nokogiri-libxml2-wasm-export-missing-c-functions
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-08T18:38:08Z"
assignee: "chunky-png-dimension-and-point"
blocked-by: "upstream libxml2-wasm release: 0.7.2 (latest) exports neither _xmlCopyNode nor _xmlDocCopyNode, which rxml_node_copy needs (ext/libxml/ruby_xml_node.c:1277-1290); tracked by nokogiri-libxml2-wasm-export-missing-c-functions (deps edge added)"
closed-reason: null
---

## Context

`LibXML::XML::Node#dup` / `#clone` (`vendor/libxml-ruby/5.0.5/lib/libxml/node.rb:15-17`, `:43-45`) are `copy(false)`, and `Node#copy` is the C extension's `rxml_node_copy` (`xmlDocCopyNode`). `packages/libxml-ruby/lib/node.ts` wraps libxml2-wasm's `XmlNode`, whose public API (`lib/nodes.d.mts`) exposes no node copy, so neither `copy` nor `dup` can be ported on the current binding. With libxml-ruby enrolled in `enrollment.protocolDefinition`, `Node#dup` is scored missing.

## Acceptance criteria

- Decide the binding route for `xmlDocCopyNode` (upstream libxml2-wasm API, or a raw-binding call through the package's exported wasm functions).
- Port `Node#copy(deep)`, then `dup` / `clone` as `copy(false)` via `rbObjDup` / the `initializeCopy` hook per CLAUDE.md § "Fidelity is the job".
- `pnpm parity:api --package libxml-ruby` no longer reports `Node#dup` missing.
