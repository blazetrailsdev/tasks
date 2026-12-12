---
title: "nokogiri ports dup, inspect and pretty_print and joins both protocol enrollments"
status: blocked
updated: 2026-12-08
rfc: "0123-blocked-convergence-holding"
cluster: protocol
packages:
  - "nokogiri"
  - "parity"
deps:
  - enroll-protocol-free-packages
  - nokogiri-libxml2-wasm-export-missing-c-functions
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11275
claim: "2026-12-08T18:38:08Z"
assignee: "chunky-png-dimension-and-point"
blocked-by: "upstream libxml2-wasm release: no _xmlDocCopyNode / _xmlCopyDoc export, so Node#dup, Document#dup and DocumentFragment#dup cannot be ported and nokogiri cannot enroll (deps: nokogiri-libxml2-wasm-export-missing-c-functions). trails#11275 ported the seven inspect / pretty_print members; remaining: the three dups, HTML4::ElementDescription#inspect, both enrollments, six stale toHash tags."
closed-reason: null
---

## Context

In the `enrollment-all` audit (trailmap `/audits/enrollment-all-20261206T035221Z.md`, measured at trails `9265476771`), adding nokogiri to `enrollment.protocolDefinition` reports 11 missing members (`vendor/nokogiri/v1.19.7/lib/nokogiri/`):

- `xml/node.rb`: `Nokogiri::XML::Node#dup`, `#inspect`, `#pretty_print`
- `xml/document.rb`: `XML::Document#dup`
- `xml/document_fragment.rb`: `XML::DocumentFragment#dup`
- `xml/namespace.rb`: `XML::Namespace#inspect`, `#pretty_print`
- `xml/node_set.rb`: `XML::NodeSet#inspect`
- `xml/pp/node.rb`: `XML::PP::Node#inspect`, `#pretty_print`
- `html4/element_description.rb`: `HTML4::ElementDescription#inspect`

Enrolling nokogiri makes six `@missingRailsCall … PERMANENT` tags on `packages/nokogiri/lib/version/info.ts` `toHash` stale (`expand_path`, `join`, `dirname`, `shellescape`, `exist?`, `local`); they are deleted here (`pnpm parity:api:build --package nokogiri` drops them).

trails#11275 ported the seven `inspect` / `pretty_print` members on `Node`, `Namespace`, `NodeSet` and `PP::Node`. The three `dup` members need `_xmlDocCopyNode` / `_xmlCopyDoc`, and `HTML4::ElementDescription` is defined in C over libxml2's `htmlTagLookup` (`ext/nokogiri/html4_element_description.c`); libxml2-wasm 0.7.2 exports none of them. The operator ruled (2026-12-08) that `htmlTagLookup` is pulled in and the class is ported, not ruled out of scope with its `NOT_CALLED` HTML4 siblings. `nokogiri-libxml2-wasm-export-missing-c-functions` tracks the exports.

## Acceptance criteria

- `pnpm parity:api` reports none of the missing members above, and `pnpm parity:api:calls` is green, with `nokogiri` added to both `enrollment.protocolDefinition` and `enrollment.protocolCall` in `parity.config.ts`.
- Each member is ported from the cited Ruby body by CLAUDE.md § "Fidelity is the job": `dup` / `initialize_copy` through `rbObjDup` and the `initializeCopy` hook, `inspect` matching Ruby's string.
- `HTML4::ElementDescription` is ported over `Nokogiri.LibXml2.htmlTagLookup` (operator ruling, 2026-12-08), with its `#inspect`.
