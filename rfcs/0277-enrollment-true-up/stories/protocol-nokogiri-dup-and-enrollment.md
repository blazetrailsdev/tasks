---
title: "protocol-nokogiri-dup-and-enrollment"
status: closed
updated: 2026-12-08
rfc: "0277-enrollment-true-up"
cluster: null
packages: []
deps:
  - nokogiri-libxml2-wasm-export-missing-c-functions
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "FALSIFIED: duplicate. The dup members, ElementDescription#inspect and both enrollments stay on protocol-nokogiri-dup-inspect-pretty-print, which trails#11275 does not close."
---

## Context

Split from `protocol-nokogiri-dup-inspect-pretty-print`, whose PR ported the seven `inspect` / `pretty_print` members (`Nokogiri::XML::PP::Node#inspect` / `#pretty_print` in `packages/nokogiri/lib/xml/pp/node.ts`, included by `XML::Node` and `XML::Namespace`; `XML::NodeSet#inspect`) but could not enroll nokogiri. With nokogiri added to `enrollment.protocolDefinition` in `parity.config.ts`, `pnpm parity:api --package nokogiri` still reports four missing members (`vendor/nokogiri/v1.19.7/lib/nokogiri/`):

- `xml/node.rb:144-146` `Nokogiri::XML::Node#dup` is `super().initialize_copy_with_args(self, level, new_parent_doc)`, and `initialize_copy_with_args` (`ext/nokogiri/xml_node.c:963-989`) is `xmlDocCopyNode`.
- `xml/document.rb:208-211` `XML::Document#dup` is `OBJECT_DUP_METHOD.bind_call(self)` then `initialize_copy_with_args(self, level)`, the C `xmlCopyDoc` (`ext/nokogiri/xml_document.c`).
- `xml/document_fragment.rb:113-120` `XML::DocumentFragment#dup` calls `document.dup` and `child.dup(1, new_document)`.
- `html4/element_description.rb:19-21` `HTML4::ElementDescription#inspect`. The class is defined in C over libxml2's `htmlTagLookup` (`ext/nokogiri/html4_element_description.c`); `packages/nokogiri/lib` has no `html4/` directory, and `html4.rb`, `html4/builder.rb` and `html4/entity_lookup.rb` already carry `NOT_CALLED` rows in `packages/nokogiri/parity.config.ts`.

libxml2-wasm 0.7.2 (`node_modules/libxml2-wasm/lib/libxml2raw.d.mts`) exports neither `_xmlDocCopyNode` nor `_xmlCopyDoc`; `nokogiri-libxml2-wasm-export-missing-c-functions` tracks that release and names the `dup` half as blocked on it.

Enrolling also makes six `@missingRailsCall … PERMANENT` tags on `packages/nokogiri/lib/version/info.ts` `toHash` stale (`expand_path`, `join`, `dirname`, `shellescape`, `exist?`, `local`); `pnpm parity:api:build --package nokogiri` drops them.

## Acceptance criteria

- `Node#dup` / `#clone` and `initializeCopyWithArgs`, `Document#dup` / `#clone`, and `DocumentFragment#dup` are ported line for line from the cited bodies over `Nokogiri.LibXml2.xmlDocCopyNode` / `xmlCopyDoc`, through `rbObjDup` / `rbObjClone`.
- `HTML4::ElementDescription#inspect` is settled: the class is ported, or `html4/element_description.rb` is ruled out of scope with its HTML4 siblings.
- `nokogiri` is added to both `enrollment.protocolDefinition` and `enrollment.protocolCall`; `pnpm parity:api` reports none of the four members missing and `pnpm parity:api:calls` is green, with the six stale `toHash` tags deleted.
- The `it.skip` dup / clone tests in `packages/nokogiri/test/xml/test-document.test.ts` ("document dup", "document clone", "node ownership after document dup", …) are un-skipped.
