---
title: "nokogiri-port-test-document-rb-1-remainder-2"
status: in-progress
updated: 2026-12-06
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: ["nokogiri"]
deps: []
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11190
claim: "2026-12-06T15:24:18Z"
assignee: "nokogiri-html5-node-prepended-onto-xml-node"
blocked-by: null
closed-reason: null
---

## Context

`nokogiri-port-test-document-rb-1-remainder` ported `collect_namespaces`, `million_laugh_attach_2`, the six `NoMethodError` tests (`vendor/nokogiri/v1.19.7/test/xml/test_document.rb:332-367`), `dup`/`clone` singleton-class tests (`:494-518`), `document_should_not_have_default_ns`, `XML_takes_block`, and `namespace_should_not_exist` into `packages/nokogiri/test/xml/test-document.test.ts`. Still unported, each needing library surface trails lacks:

- `subclass_initialize_modify` (`:142-152`): `XML::Node.new(name, doc)`, `content=`.
- `create_element_with_a_prefix_declared_on_the_root_uses_that_namespace` (`:199-207`): uses `assert_pattern`, permanently unportable (CLAUDE.md, "Ruby pattern matching has no port") unless rewritten to plain assertions.
- `create_element_with_invalid_namespace` (`:219-228`).
- internal/external subset tests (`:267-326`): `Document#create_internal_subset`, `#create_external_subset`, `#external_subset`, `dtdload`.
- `version` (`:328-330`): `Document#version`.
- `validate`, `validate_no_internal_subset` (`:452-464`): `Document#validate`.
- the `dup`/`clone` loop (`:466-492`): `Document#dup(level)` / `#clone`.
- `manually_adding_reference_entities` (`:61-70`): `EntityReference.new`, `Document#to_html`.
- `pp` (`:261-265`).
- `ignore_unknown_namespace` (`:115-126`), `non_existent_function` (`:592-603`) and `inspect_object_with_no_data_ptr` (`:520-530`): each has a `jruby?` / older-libxml2 / `respond_to?(:data_ptr?)` arm trails never takes; `vitest/no-conditional-in-test` forbids porting the arm and dropping it reds `assertion-count-mismatch`, so each needs a row in a new `packages/parity/lib/test-compare/assertion-receipts/nokogiri.ts`.
- `Document`'s `undef_method :swap, :default_namespace=, :line, :add_namespace, :line=` (`lib/nokogiri/xml/document.rb:434-437`) are not in its `rbModUndefMethod` list (no `XML::Node` member carries those names yet).

## Acceptance criteria

- [ ] Every test listed above is ported with nokogiri's name under `TestDocument > Nokogiri::XML::Document`, or skipped naming the story for the missing surface.
- [ ] The JRuby-only tests ("wraps a Java document", "shares the same data structure as shown when modified via Java interop" / "…via Nokogiri", "returns the underlying java object") get a per-test `PERMANENT` row in `packages/parity/lib/unported-files/nokogiri.ts`, so `pnpm parity:test --package nokogiri --missing` lists none of them.
