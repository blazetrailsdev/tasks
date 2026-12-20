---
title: "parity-ruby-extractor-c-ext-superclass"
status: in-progress
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11635
claim: "2026-12-20T19:56:12Z"
assignee: "parity-ruby-extractor-c-ext-superclass"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api --package libxml-ruby --inheritance` reports `error.ts:Error ruby<(none)> ts<StandardError>`. The TS class is right: `vendor/libxml-ruby/6.0.0/ext/libxml/ruby_xml_error.c:181` defines `eXMLError = rb_define_class_under(mXML, "Error", rb_eStandardError)`, and `lib/libxml/error.rb` only reopens `class Error`, so the Ruby extractor (`packages/parity/lib/api-compare/`) records no superclass. The fix is in the extractor, not the port: read the superclass from a gem's C extension `rb_define_class_under` call. Do not add a name-keyed `TS_ROOT_INTERMEDIATE` row (`packages/parity/lib/api-compare/compare.ts`), which would also match any other class named `Error`.

## Acceptance criteria

- [ ] The Ruby API extractor gives a reopened class the superclass its gem's C extension `rb_define_class_under` declares.
- [ ] `pnpm parity:api --package libxml-ruby --inheritance` reports no mismatch for `error.ts:Error`.
