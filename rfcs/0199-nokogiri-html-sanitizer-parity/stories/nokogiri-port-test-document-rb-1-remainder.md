---
title: "nokogiri-port-test-document-rb-1-remainder"
status: in-progress
updated: 2026-12-04
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 9
pr: trails#11107
claim: "2026-12-04T18:17:09Z"
assignee: "nokogiri-xml-node-wrap-attr-fragment-arms"
blocked-by: null
closed-reason: null
---

## Context

trails#10936 ported a first batch of `vendor/nokogiri/v1.19.7/test/xml/test_document.rb:1-670` into `packages/nokogiri/test/xml/test-document.test.ts` under `TestDocument > Nokogiri::XML::Document`. Still unported: `collect_namespaces`, `subclass_initialize_modify`, `create_element_with_a_prefix_declared_on_the_root_uses_that_namespace`, the internal/external subset tests (`:268-318`), `version`, the `NoMethodError` tests (`:326-367`), `validate*`, the `dup`/`clone` loop (`:452-477`), singleton-class dup/clone, `inspect_object_with_no_data_ptr`, `document_should_not_have_default_ns`, `XML_takes_block`, `non_existent_function`, `to_xml_with_indent`, `write_xml_to_with_indent`, `manually_adding_reference_entities`, `million_laugh_attach_2`, `ignore_unknown_namespace` and `create_element_with_invalid_namespace` (both need their jruby arms handled against the assertion-count ratchet), and `pp`. Six ported tests are `it.skip` under `BLOCKED: nokogiri-libxml2-wasm-export-missing-c-functions` (strict `StringIO` arm, `Attr` instance from `attributes`, `Node#path`, initial-space parse, `Document#inner_html`).

## Acceptance criteria

- [ ] Every remaining test in `test_document.rb:1-670` is ported with nokogiri's name under `TestDocument > Nokogiri::XML::Document`, or skipped naming the missing export's story.
